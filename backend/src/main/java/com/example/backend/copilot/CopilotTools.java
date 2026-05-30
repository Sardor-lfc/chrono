package com.example.backend.copilot;

import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import com.example.backend.ActivityEntry;
import com.example.backend.ActivityEntryRepository;
import com.example.backend.ProjectEntry;
import com.example.backend.ProjectEntryRepository;
import com.example.backend.TaskEntry;
import com.example.backend.TaskEntryRepository;
import com.fasterxml.jackson.databind.JsonNode;

/**
 * The set of actions the copilot agent is allowed to take. {@link #specs()}
 * describes them to the model and {@link #run} executes whatever the model
 * decided to call. Everything is scoped to the caller's email so the agent can
 * never read or touch another user's data.
 *
 * Reads return plain text the model can summarise. Writes also return a
 * {@link CopilotAction} so the controller can report exactly what changed.
 */
@Component
public class CopilotTools {

    private static final Logger log = LoggerFactory.getLogger(CopilotTools.class);

    private final ProjectEntryRepository projectRepo;
    private final TaskEntryRepository taskRepo;
    private final ActivityEntryRepository activityRepo;

    public CopilotTools(ProjectEntryRepository projectRepo,
                        TaskEntryRepository taskRepo,
                        ActivityEntryRepository activityRepo) {
        this.projectRepo = projectRepo;
        this.taskRepo = taskRepo;
        this.activityRepo = activityRepo;
    }

    public record ToolResult(String content, CopilotAction action) {
        static ToolResult text(String content) { return new ToolResult(content, null); }
        static ToolResult done(String content, CopilotAction action) { return new ToolResult(content, action); }
    }

    public List<Map<String, Object>> specs() {
        return List.of(
            function("list_projects",
                "List the user's projects with status, budget and time spent.",
                schema(Map.of(), List.of())),

            function("list_tasks",
                "List the user's tasks. Optionally filter by status or project name. Use this to find a task id before updating it.",
                schema(Map.of(
                    "status", prop("string", "Filter by status: 'In Progress' or 'Completed'. Omit for all."),
                    "project", prop("string", "Filter by project name. Omit for all.")
                ), List.of())),

            function("log_time",
                "Record a block of tracked time for the user. Confirm the details with the user before calling this.",
                schema(Map.of(
                    "category", prop("string", "What the time was spent on, e.g. 'Frontend development'."),
                    "startTime", prop("string", "Start time in 24h HH:mm format."),
                    "endTime", prop("string", "End time in 24h HH:mm format."),
                    "date", prop("string", "Date in YYYY-MM-DD. Defaults to today if omitted.")
                ), List.of("category", "startTime", "endTime"))),

            function("create_task",
                "Create a new task for the user. Confirm the name and project with the user before calling this.",
                schema(Map.of(
                    "taskName", prop("string", "Short task title."),
                    "project", prop("string", "Project the task belongs to."),
                    "hoursToSpend", prop("number", "Estimated hours for the task."),
                    "team", prop("string", "Team or person responsible."),
                    "description", prop("string", "Optional longer description.")
                ), List.of("taskName"))),

            function("update_task_status",
                "Mark an existing task as 'In Progress' or 'Completed'. Look up the task id with list_tasks first.",
                schema(Map.of(
                    "taskId", prop("integer", "Id of the task to update."),
                    "status", prop("string", "New status: 'In Progress' or 'Completed'.")
                ), List.of("taskId", "status")))
        );
    }

    public ToolResult run(String name, JsonNode args, String userEmail) {
        log.info("Agent tool '{}' for {}", name, userEmail);
        return switch (name) {
            case "list_projects" -> listProjects(userEmail);
            case "list_tasks" -> listTasks(args, userEmail);
            case "log_time" -> logTime(args, userEmail);
            case "create_task" -> createTask(args, userEmail);
            case "update_task_status" -> updateTaskStatus(args, userEmail);
            default -> ToolResult.text("Unknown tool: " + name);
        };
    }

    private ToolResult listProjects(String userEmail) {
        List<ProjectEntry> projects = projectRepo.findByUserEmailWithFilters(userEmail, null, null);
        if (projects.isEmpty()) return ToolResult.text("The user has no projects yet.");

        StringBuilder sb = new StringBuilder("Projects:\n");
        for (ProjectEntry p : projects) {
            sb.append("- ").append(p.getName());
            if (p.getClient() != null) sb.append(" (client: ").append(p.getClient()).append(")");
            sb.append(" — status ").append(p.getStatus() != null ? p.getStatus().wire() : "unknown");
            sb.append(", budget ").append(p.getBudgetHours() != null ? p.getBudgetHours() : 0).append("h");
            sb.append(", spent ").append(p.getTimeSpent() != null ? p.getTimeSpent() : 0).append("h\n");
        }
        return ToolResult.text(sb.toString());
    }

    private ToolResult listTasks(JsonNode args, String userEmail) {
        String status = text(args, "status");
        String project = text(args, "project");
        List<TaskEntry> tasks = taskRepo.findTasksWithFilters(userEmail, status, project);
        if (tasks.isEmpty()) return ToolResult.text("No matching tasks.");

        StringBuilder sb = new StringBuilder("Tasks:\n");
        for (TaskEntry t : tasks) {
            sb.append("- [#").append(t.getId()).append("] ").append(t.getTaskName());
            if (t.getProject() != null) sb.append(" — ").append(t.getProject());
            sb.append(", ").append(t.getStatus());
            if (t.getHoursToSpend() != null) sb.append(", ").append(t.getHoursToSpend()).append("h");
            sb.append("\n");
        }
        return ToolResult.text(sb.toString());
    }

    private ToolResult logTime(JsonNode args, String userEmail) {
        String category = text(args, "category");
        String start = text(args, "startTime");
        String end = text(args, "endTime");
        if (category == null || start == null || end == null) {
            return ToolResult.text("Missing category, startTime or endTime, can't log this.");
        }

        ActivityEntry entry = new ActivityEntry(start, end, category);
        entry.setUserEmail(userEmail);
        String date = text(args, "date");
        if (date != null) {
            try {
                entry.setEntryDate(LocalDate.parse(date));
            } catch (Exception e) {
                return ToolResult.text("Couldn't read the date '" + date + "', expected YYYY-MM-DD.");
            }
        }

        ActivityEntry saved = activityRepo.save(entry);
        String summary = "Logged " + category + " from " + start + " to " + end
                + " on " + saved.getEntryDate();
        return ToolResult.done(summary, new CopilotAction("log_time", summary, saved.getId()));
    }

    private ToolResult createTask(JsonNode args, String userEmail) {
        String taskName = text(args, "taskName");
        if (taskName == null) return ToolResult.text("A task needs a name.");

        TaskEntry task = new TaskEntry();
        task.setUserEmail(userEmail);
        task.setTaskName(taskName);
        task.setProject(text(args, "project"));
        task.setTeam(text(args, "team"));
        task.setDescription(text(args, "description"));
        task.setHoursToSpend(number(args, "hoursToSpend"));
        task.setStatus("In Progress");

        TaskEntry saved = taskRepo.save(task);
        String summary = "Created task \"" + taskName + "\""
                + (saved.getProject() != null ? " in " + saved.getProject() : "");
        return ToolResult.done(summary, new CopilotAction("create_task", summary, saved.getId()));
    }

    private ToolResult updateTaskStatus(JsonNode args, String userEmail) {
        if (!args.hasNonNull("taskId")) return ToolResult.text("Need a taskId to update.");
        Long taskId = args.get("taskId").asLong();
        String status = text(args, "status");
        if (status == null) return ToolResult.text("Need a status to set.");

        return taskRepo.findByIdAndUserEmail(taskId, userEmail)
                .map(task -> {
                    task.setStatus(status);
                    taskRepo.save(task);
                    String summary = "Marked \"" + task.getTaskName() + "\" as " + status;
                    return ToolResult.done(summary, new CopilotAction("update_task_status", summary, taskId));
                })
                .orElseGet(() -> ToolResult.text("No task #" + taskId + " found for this user."));
    }

    private static String text(JsonNode args, String field) {
        if (args == null || !args.hasNonNull(field)) return null;
        String value = args.get(field).asText().trim();
        return value.isEmpty() ? null : value;
    }

    private static Double number(JsonNode args, String field) {
        return args != null && args.hasNonNull(field) ? args.get(field).asDouble() : null;
    }

    private static Map<String, Object> function(String name, String description, Map<String, Object> parameters) {
        return Map.of("type", "function", "function", Map.of(
                "name", name,
                "description", description,
                "parameters", parameters));
    }

    private static Map<String, Object> schema(Map<String, Object> properties, List<String> required) {
        Map<String, Object> schema = new LinkedHashMap<>();
        schema.put("type", "object");
        schema.put("properties", properties);
        schema.put("required", required);
        return schema;
    }

    private static Map<String, Object> prop(String type, String description) {
        return Map.of("type", type, "description", description);
    }
}
