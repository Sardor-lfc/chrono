package com.example.backend.copilot.tools;

import com.example.backend.TaskEntryService;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

import static com.example.backend.copilot.tools.ToolSpec.prop;

@Component
public class UpdateTaskStatusTool implements CopilotTool {

    private final TaskEntryService tasks;

    public UpdateTaskStatusTool(TaskEntryService tasks) {
        this.tasks = tasks;
    }

    @Override
    public String name() {
        return "update_task_status";
    }

    @Override
    public Map<String, Object> spec() {
        return ToolSpec.function(name(),
                "Mark an existing task as 'In Progress' or 'Completed'. Look up the task id with list_tasks first.",
                Map.of(
                    "taskId", prop("integer", "Id of the task to update."),
                    "status", prop("string", "New status: 'In Progress' or 'Completed'.")
                ), List.of("taskId", "status"));
    }

    @Override
    public ToolResult run(JsonNode args, String userEmail) {
        if (args == null || !args.hasNonNull("taskId")) return ToolResult.text("Need a taskId to update.");
        Long taskId = args.get("taskId").asLong();
        String status = ToolArgs.text(args, "status");
        if (status == null) return ToolResult.text("Need a status to set.");

        return tasks.changeStatus(taskId, status, userEmail)
                .map(task -> ToolResult.done(name(), "Marked \"" + task.getTaskName() + "\" as " + status, taskId))
                .orElseGet(() -> ToolResult.text("No task #" + taskId + " found for this user."));
    }
}
