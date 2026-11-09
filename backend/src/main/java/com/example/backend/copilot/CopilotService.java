package com.example.backend.copilot;

import com.example.backend.ai.OpenAiClient;
import com.example.backend.copilot.tools.ToolResult;
import com.example.backend.exception.ResourceNotFoundException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class CopilotService {

    private static final Logger log = LoggerFactory.getLogger(CopilotService.class);

    // gpt-4o-mini handles tool calling fine and keeps cost low. Bump to gpt-4o
    // if you want more reliable multi-step planning.
    private static final String MODEL = "gpt-4o-mini";

    // safety net so a confused model can't loop on tool calls forever
    private static final int MAX_TOOL_ROUNDS = 6;

    private final CopilotConversationRepository conversationRepo;
    private final CopilotMessageRepository messageRepo;
    private final CopilotTools tools;
    private final OpenAiClient openAi;
    private final ObjectMapper mapper = new ObjectMapper();

    public CopilotService(CopilotConversationRepository conversationRepo,
                          CopilotMessageRepository messageRepo,
                          CopilotTools tools,
                          OpenAiClient openAi) {
        this.conversationRepo = conversationRepo;
        this.messageRepo = messageRepo;
        this.tools = tools;
        this.openAi = openAi;
    }

    private record AgentResult(String message, List<CopilotAction> actions) {}

    public CopilotChatResponse chat(String userEmail, CopilotChatRequest request) {
        CopilotConversation conversation;
        if (request.getConversationId() != null) {
            conversation = conversationRepo.findByIdAndUserEmail(request.getConversationId(), userEmail)
                    .orElseThrow(() -> new ResourceNotFoundException("Conversation", "id", request.getConversationId()));
        } else {
            String title = extractTitle(request.getMessages());
            conversation = new CopilotConversation(userEmail, title);
            conversation = conversationRepo.save(conversation);
        }

        // save user message directly, don't touch the lazy messages list
        String userContent = getLastUserMessage(request.getMessages());
        CopilotMessage userMsg = new CopilotMessage("user", userContent);
        userMsg.setConversation(conversation);
        messageRepo.save(userMsg);

        AgentResult result;
        try {
            result = runAgent(userEmail, request.getMessages(), request.getContext());
        } catch (Exception e) {
            log.error("Agent run failed", e);
            result = new AgentResult("Sorry, I couldn't process that right now. Please try again.", List.of());
        }

        // save assistant response directly
        CopilotMessage assistantMsg = new CopilotMessage("assistant", result.message());
        assistantMsg.setConversation(conversation);
        messageRepo.save(assistantMsg);

        conversation.setUpdatedAt(LocalDateTime.now());
        conversationRepo.save(conversation);

        CopilotChatResponse response = new CopilotChatResponse(result.message(), conversation.getId());
        response.setActions(result.actions());
        return response;
    }

    public List<CopilotConversationDTO> getConversations(String userEmail) {
        List<CopilotConversation> conversations = conversationRepo
                .findByUserEmailOrderByUpdatedAtDesc(userEmail);

        return conversations.stream().map(conv -> {
            CopilotConversationDTO dto = new CopilotConversationDTO();
            dto.setId(conv.getId());
            dto.setTitle(conv.getTitle());
            dto.setCreatedAt(conv.getCreatedAt());
            dto.setUpdatedAt(conv.getUpdatedAt());
            dto.setMessages(List.of());
            return dto;
        }).toList();
    }

    public CopilotConversationDTO getConversation(Long id, String userEmail) {
        CopilotConversation conv = conversationRepo.findByIdAndUserEmail(id, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Conversation", "id", id));

        // query messages separately, never touch the lazy collection
        List<CopilotMessage> msgs = messageRepo.findByConversationIdOrderByCreatedAtAsc(id);

        CopilotConversationDTO dto = new CopilotConversationDTO();
        dto.setId(conv.getId());
        dto.setTitle(conv.getTitle());
        dto.setCreatedAt(conv.getCreatedAt());
        dto.setUpdatedAt(conv.getUpdatedAt());

        List<CopilotMessageDTO> msgDtos = msgs.stream().map(m -> {
            CopilotMessageDTO md = new CopilotMessageDTO();
            md.setId(m.getId());
            md.setRole(m.getRole());
            md.setContent(m.getContent());
            md.setCreatedAt(m.getCreatedAt());
            return md;
        }).toList();

        dto.setMessages(msgDtos);
        return dto;
    }

    public void deleteConversation(Long id, String userEmail) {
        CopilotConversation conv = conversationRepo.findByIdAndUserEmail(id, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Conversation", "id", id));

        messageRepo.deleteAll(messageRepo.findByConversationIdOrderByCreatedAtAsc(conv.getId()));
        conversationRepo.delete(conv);
    }

    /**
     * Runs the chat through OpenAI with tool calling enabled. The model can ask
     * to call a tool, we run it, feed the result back, and repeat until it has a
     * final answer (or we hit the round limit). Any writes the tools performed
     * are collected so the caller can show them to the user.
     */
    private AgentResult runAgent(String userEmail,
                                 List<CopilotChatRequest.ChatMsg> history,
                                 Map<String, Object> context) {
        List<Map<String, Object>> messages = new ArrayList<>();
        messages.add(message("system", buildSystemPrompt(context)));
        for (var msg : history) {
            messages.add(message(msg.getRole(), msg.getContent()));
        }

        List<CopilotAction> actions = new ArrayList<>();

        for (int round = 0; round < MAX_TOOL_ROUNDS; round++) {
            Map<String, Object> body = new HashMap<>();
            body.put("model", MODEL);
            body.put("messages", messages);
            body.put("tools", tools.specs());
            body.put("temperature", 0.4);

            JsonNode message = openAi.chat(body).path("choices").get(0).path("message");
            JsonNode toolCalls = message.path("tool_calls");

            if (!toolCalls.isArray() || toolCalls.isEmpty()) {
                return new AgentResult(message.path("content").asText(""), actions);
            }

            // echo the assistant's tool request back into the history, then
            // answer each call with a matching tool message
            Map<String, Object> assistant = new HashMap<>();
            assistant.put("role", "assistant");
            assistant.put("content", message.hasNonNull("content") ? message.get("content").asText() : null);
            assistant.put("tool_calls", mapper.convertValue(toolCalls, List.class));
            messages.add(assistant);

            for (JsonNode call : toolCalls) {
                String name = call.path("function").path("name").asText();
                JsonNode args = parseArguments(call.path("function").path("arguments").asText());
                ToolResult result = tools.run(name, args, userEmail);

                Map<String, Object> toolMessage = new HashMap<>();
                toolMessage.put("role", "tool");
                toolMessage.put("tool_call_id", call.path("id").asText());
                toolMessage.put("content", result.content());
                messages.add(toolMessage);

                if (result.action() != null) actions.add(result.action());
            }
        }

        return new AgentResult(
                "I started on that but it took more steps than I can do in one go. Try breaking it into smaller asks.",
                actions);
    }

    private Map<String, Object> message(String role, String content) {
        Map<String, Object> m = new HashMap<>();
        m.put("role", role);
        m.put("content", content);
        return m;
    }

    private JsonNode parseArguments(String raw) {
        try {
            return raw == null || raw.isBlank() ? mapper.createObjectNode() : mapper.readTree(raw);
        } catch (Exception e) {
            log.warn("Could not parse tool arguments: {}", raw);
            return mapper.createObjectNode();
        }
    }

    @SuppressWarnings("unchecked")
    private String buildSystemPrompt(Map<String, Object> context) {
        if (context == null) {
            return getBasePrompt("No project data available.");
        }

        StringBuilder sb = new StringBuilder();

        Map<String, Object> summary = (Map<String, Object>) context.getOrDefault("summary", Map.of());
        sb.append("SUMMARY:\n");
        sb.append("- Total Projects: ").append(summary.getOrDefault("totalProjects", 0));
        sb.append(" (").append(summary.getOrDefault("activeProjects", 0)).append(" active, ");
        sb.append(summary.getOrDefault("completedProjects", 0)).append(" completed)\n");
        sb.append("- Total Tasks: ").append(summary.getOrDefault("totalTasks", 0));
        sb.append(" (").append(summary.getOrDefault("inProgressTasks", 0)).append(" in progress, ");
        sb.append(summary.getOrDefault("completedTasks", 0)).append(" completed)\n");
        sb.append("- Team: ").append(summary.getOrDefault("totalTeamMembers", 0));
        sb.append(" members (").append(summary.getOrDefault("activeMembers", 0)).append(" active)\n");
        sb.append("- Budget: ").append(summary.getOrDefault("totalTimeSpent", 0));
        sb.append("h / ").append(summary.getOrDefault("totalBudgetHours", 0)).append("h\n\n");

        List<Map<String, Object>> projects = (List<Map<String, Object>>) context.getOrDefault("projects", List.of());
        sb.append("PROJECTS:\n");
        for (var p : projects) {
            double timeSpent = toDouble(p.getOrDefault("timeSpent", 0));
            int budgetHours = toInt(p.getOrDefault("budgetHours", 0));
            int progress = budgetHours > 0 ? (int) Math.round((timeSpent / budgetHours) * 100) : 0;
            boolean over = timeSpent > budgetHours;
            sb.append("- ").append(p.getOrDefault("name", "")).append(" (").append(p.getOrDefault("client", "")).append("): ");
            sb.append(p.getOrDefault("status", "")).append(", ").append(progress).append("% budget used");
            sb.append(" (").append(timeSpent).append("h / ").append(budgetHours).append("h)");
            if (over) sb.append(" OVER BUDGET");
            sb.append("\n");
        }

        List<Map<String, Object>> tasks = (List<Map<String, Object>>) context.getOrDefault("tasks", List.of());
        List<Map<String, Object>> activeTasks = tasks.stream()
                .filter(t -> "In Progress".equals(t.get("status")))
                .limit(10)
                .toList();
        sb.append("\nACTIVE TASKS:\n");
        for (var t : activeTasks) {
            sb.append("- ").append(t.getOrDefault("taskName", "")).append(" (").append(t.getOrDefault("project", "")).append(")");
            sb.append(" - ").append(t.getOrDefault("hoursToSpend", "")).append("h, team: ").append(t.getOrDefault("team", ""));
            sb.append("\n");
        }

        List<Map<String, Object>> team = (List<Map<String, Object>>) context.getOrDefault("team", List.of());
        sb.append("\nTEAM:\n");
        for (var m : team) {
            int workload = toInt(m.getOrDefault("workload", 0));
            String wStatus = workload > 100 ? "OVERLOADED" : workload > 80 ? "High" : workload < 50 ? "Low" : "Normal";
            sb.append("- ").append(m.getOrDefault("firstName", "")).append(" (").append(m.getOrDefault("teamOfWork", "")).append("): ");
            sb.append(m.getOrDefault("status", "")).append(", ").append(workload).append("% (").append(wStatus).append("), ");
            sb.append(m.getOrDefault("hoursToday", 0)).append("h today, task: ").append(m.getOrDefault("currentTask", "none"));
            sb.append("\n");
        }

        return getBasePrompt(sb.toString());
    }

    private String getBasePrompt(String dataSection) {
        return """
            You are AI Cortex, a project management assistant. You help managers understand
            their projects, team workload and priorities, and you can take actions on their
            behalf using the tools provided.

            The snapshot below is a quick summary for context. For anything that needs the
            current, exact state (task ids, full project list) call the matching tool instead
            of relying on the snapshot.

            CURRENT DATA:
            """ + dataSection + """

            TOOLS:
            - You can log time, create tasks and update task status.
            - Before any tool that changes data (log_time, create_task, update_task_status),
              confirm the details with the user first, unless they have clearly already told
              you to go ahead. Never guess missing details like project name or times.
            - To update a task, find its id with list_tasks first.

            RULES:
            1. Flag over-budget projects and overloaded team members.
            2. Suggest priorities for in-progress tasks.
            3. Use markdown for readability and keep replies concise and actionable.
            4. >100% workload = overloaded, >80% = high, <50% = underutilized.
            5. After you take an action, tell the user plainly what you did.
            """;
    }

    private String extractTitle(List<CopilotChatRequest.ChatMsg> messages) {
        if (messages == null || messages.isEmpty()) return "New conversation";
        String first = messages.get(messages.size() - 1).getContent();
        if (first.length() > 80) return first.substring(0, 80) + "...";
        return first;
    }

    private String getLastUserMessage(List<CopilotChatRequest.ChatMsg> messages) {
        for (int i = messages.size() - 1; i >= 0; i--) {
            if ("user".equals(messages.get(i).getRole())) {
                return messages.get(i).getContent();
            }
        }
        return "";
    }

    private double toDouble(Object val) {
        if (val instanceof Number n) return n.doubleValue();
        try { return Double.parseDouble(val.toString()); } catch (Exception e) { return 0; }
    }

    private int toInt(Object val) {
        if (val instanceof Number n) return n.intValue();
        try { return Integer.parseInt(val.toString()); } catch (Exception e) { return 0; }
    }
}
