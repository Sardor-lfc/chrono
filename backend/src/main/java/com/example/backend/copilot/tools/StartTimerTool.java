package com.example.backend.copilot.tools;

import com.example.backend.exception.ConflictException;
import com.example.backend.timer.StartTimerRequest;
import com.example.backend.timer.TimerDTO;
import com.example.backend.timer.TimerService;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

import static com.example.backend.copilot.tools.ToolSpec.prop;

@Component
public class StartTimerTool implements CopilotTool {

    private final TimerService timers;

    public StartTimerTool(TimerService timers) {
        this.timers = timers;
    }

    @Override
    public String name() {
        return "start_timer";
    }

    @Override
    public Map<String, Object> spec() {
        return ToolSpec.function(name(),
                "Start tracking time right now. Use this when the user says they are starting work on something.",
                Map.of(
                    "category", prop("string", "What they are working on, e.g. 'Frontend development'."),
                    "projectName", prop("string", "Project the work belongs to, if they named one."),
                    "billable", prop("boolean", "Whether these hours are billable to a client."),
                    "description", prop("string", "Optional note about what they are doing.")
                ), List.of("category"));
    }

    @Override
    public ToolResult run(JsonNode args, String userEmail) {
        String category = ToolArgs.text(args, "category");
        if (category == null) return ToolResult.text("Need to know what they are working on.");

        StartTimerRequest request = new StartTimerRequest();
        request.setCategory(category);
        request.setProjectName(ToolArgs.text(args, "projectName"));
        request.setDescription(ToolArgs.text(args, "description"));
        request.setBillable(ToolArgs.flag(args, "billable"));

        try {
            TimerDTO started = timers.start(request, userEmail);
            String summary = "Started a timer on " + started.getCategory()
                    + (started.getProjectName() != null ? " for " + started.getProjectName() : "");
            return ToolResult.done(name(), summary, started.getId());
        } catch (ConflictException err) {
            return ToolResult.text("A timer is already running. Stop that one first, or ask the user which they want.");
        }
    }
}
