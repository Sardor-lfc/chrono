package com.example.backend.copilot;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.*;

@Service
public class CopilotService {

    private static final Logger log = LoggerFactory.getLogger(CopilotService.class);

    private final CopilotConversationRepository conversationRepo;
    private final CopilotMessageRepository messageRepo;
    private final ObjectMapper mapper;
    private final HttpClient httpClient;

    @Value("${OPENAI_API_KEY:}")
    private String openaiApiKey;

    public CopilotService(CopilotConversationRepository conversationRepo,
                          CopilotMessageRepository messageRepo) {
        this.conversationRepo = conversationRepo;
        this.messageRepo = messageRepo;
        this.mapper = new ObjectMapper();
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(10))
                .build();
    }

    public CopilotChatResponse chat(String userEmail, CopilotChatRequest request) {
        CopilotConversation conversation;
        if (request.getConversationId() != null) {
            conversation = conversationRepo.findById(request.getConversationId())
                    .orElseThrow(() -> new RuntimeException("Conversation not found"));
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

        // call openai
        String aiResponse;
        try {
            aiResponse = callOpenAI(request.getMessages(), request.getContext());
        } catch (Exception e) {
            log.error("OpenAI call failed", e);
            aiResponse = "Sorry, I couldn't process that right now. Please try again.";
        }

        // save assistant response directly
        CopilotMessage assistantMsg = new CopilotMessage("assistant", aiResponse);
        assistantMsg.setConversation(conversation);
        messageRepo.save(assistantMsg);

        // update timestamp on conversation
        conversation.setUpdatedAt(LocalDateTime.now());
        conversationRepo.save(conversation);

        return new CopilotChatResponse(aiResponse, conversation.getId());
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

    public CopilotConversationDTO getConversation(Long id) {
        CopilotConversation conv = conversationRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Conversation not found"));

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

    public void deleteConversation(Long id) {
        messageRepo.deleteAll(messageRepo.findByConversationIdOrderByCreatedAtAsc(id));
        conversationRepo.deleteById(id);
    }

    private String callOpenAI(List<CopilotChatRequest.ChatMsg> messages, Map<String, Object> context) throws Exception {
        if (openaiApiKey == null || openaiApiKey.isBlank()) {
            throw new RuntimeException("OpenAI API key not configured");
        }

        String systemPrompt = buildSystemPrompt(context);

        List<Map<String, String>> openaiMessages = new ArrayList<>();
        openaiMessages.add(Map.of("role", "system", "content", systemPrompt));

        for (var msg : messages) {
            openaiMessages.add(Map.of("role", msg.getRole(), "content", msg.getContent()));
        }

        Map<String, Object> body = new HashMap<>();
        body.put("model", "gpt-4o-mini");
        body.put("messages", openaiMessages);
        body.put("temperature", 0.7);
        body.put("max_tokens", 1000);

        String jsonBody = mapper.writeValueAsString(body);

        HttpRequest req = HttpRequest.newBuilder()
                .uri(URI.create("https://api.openai.com/v1/chat/completions"))
                .header("Content-Type", "application/json")
                .header("Authorization", "Bearer " + openaiApiKey)
                .timeout(Duration.ofSeconds(30))
                .POST(HttpRequest.BodyPublishers.ofString(jsonBody))
                .build();

        HttpResponse<String> resp = httpClient.send(req, HttpResponse.BodyHandlers.ofString());

        if (resp.statusCode() != 200) {
            log.error("OpenAI returned {}: {}", resp.statusCode(), resp.body());
            throw new RuntimeException("OpenAI API error: " + resp.statusCode());
        }

        JsonNode root = mapper.readTree(resp.body());
        return root.path("choices").get(0).path("message").path("content").asText();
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
            You are AI Cortex, a project management assistant. You help managers understand their projects, team workload, and priorities.

            CURRENT DATA:
            """ + dataSection + """

            RULES:
            1. Answer based on the data above
            2. Flag over-budget projects and overloaded team members
            3. Suggest priorities for in-progress tasks
            4. Use markdown for readability
            5. Be concise and actionable
            6. >100% workload = overloaded, >80% = high, <50% = underutilized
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
