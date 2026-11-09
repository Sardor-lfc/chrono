package com.example.backend.copilot.tools;

import com.example.backend.TaskEntry;
import com.example.backend.TaskEntryService;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

import static com.example.backend.copilot.tools.ToolSpec.prop;

@Component
public class ListTasksTool implements CopilotTool {

    private final TaskEntryService tasks;

    public ListTasksTool(TaskEntryService tasks) {
        this.tasks = tasks;
    }

    @Override
    public String name() {
        return "list_tasks";
    }

    @Override
    public Map<String, Object> spec() {
        return ToolSpec.function(name(),
                "List the user's tasks. Optionally filter by status or project name. Use this to find a task id before updating it.",
                Map.of(
                    "status", prop("string", "Filter by status: 'In Progress' or 'Completed'. Omit for all."),
                    "project", prop("string", "Filter by project name. Omit for all.")
                ), List.of());
    }

    @Override
    public ToolResult run(JsonNode args, String userEmail) {
        List<TaskEntry> list = tasks.list(userEmail, ToolArgs.text(args, "status"), ToolArgs.text(args, "project"));
        if (list.isEmpty()) return ToolResult.text("No matching tasks.");

        StringBuilder sb = new StringBuilder("Tasks:\n");
        for (TaskEntry t : list) {
            sb.append("- [#").append(t.getId()).append("] ").append(t.getTaskName());
            if (t.getProject() != null) sb.append(" — ").append(t.getProject());
            sb.append(", ").append(t.getStatus());
            if (t.getHoursToSpend() != null) sb.append(", ").append(t.getHoursToSpend()).append("h");
            sb.append("\n");
        }
        return ToolResult.text(sb.toString());
    }
}
