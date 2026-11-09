package com.example.backend.copilot.tools;

import com.example.backend.TaskEntry;
import com.example.backend.TaskEntryService;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

import static com.example.backend.copilot.tools.ToolSpec.prop;

@Component
public class CreateTaskTool implements CopilotTool {

    private final TaskEntryService tasks;

    public CreateTaskTool(TaskEntryService tasks) {
        this.tasks = tasks;
    }

    @Override
    public String name() {
        return "create_task";
    }

    @Override
    public Map<String, Object> spec() {
        return ToolSpec.function(name(),
                "Create a new task for the user. Confirm the name and project with the user before calling this.",
                Map.of(
                    "taskName", prop("string", "Short task title."),
                    "project", prop("string", "Project the task belongs to."),
                    "hoursToSpend", prop("number", "Estimated hours for the task."),
                    "team", prop("string", "Team or person responsible."),
                    "description", prop("string", "Optional longer description.")
                ), List.of("taskName"));
    }

    @Override
    public ToolResult run(JsonNode args, String userEmail) {
        String taskName = ToolArgs.text(args, "taskName");
        if (taskName == null) return ToolResult.text("A task needs a name.");

        TaskEntry task = new TaskEntry();
        task.setTaskName(taskName);
        task.setProject(ToolArgs.text(args, "project"));
        task.setTeam(ToolArgs.text(args, "team"));
        task.setDescription(ToolArgs.text(args, "description"));
        task.setHoursToSpend(ToolArgs.number(args, "hoursToSpend"));

        TaskEntry saved = tasks.create(task, userEmail);
        String summary = "Created task \"" + taskName + "\""
                + (saved.getProject() != null ? " in " + saved.getProject() : "");
        return ToolResult.done(name(), summary, saved.getId());
    }
}
