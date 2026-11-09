package com.example.backend.copilot.tools;

import com.example.backend.time.TimeMath;
import com.example.backend.timer.TimerService;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

@Component
public class TimerStatusTool implements CopilotTool {

    private final TimerService timers;

    public TimerStatusTool(TimerService timers) {
        this.timers = timers;
    }

    @Override
    public String name() {
        return "timer_status";
    }

    @Override
    public Map<String, Object> spec() {
        return ToolSpec.function(name(),
                "Check whether a timer is running and how long it has been going.",
                Map.of(), List.of());
    }

    @Override
    public ToolResult run(JsonNode args, String userEmail) {
        return timers.current(userEmail)
                .map(t -> ToolResult.text("Running: " + t.getCategory()
                        + (t.getProjectName() != null ? " on " + t.getProjectName() : "")
                        + ", going for " + TimeMath.describeDuration(t.getElapsedSeconds() / 60)
                        + (t.isBillable() ? ", billable" : ", not billable")))
                .orElseGet(() -> ToolResult.text("No timer is running."));
    }
}
