package com.example.backend.copilot.tools;

import com.example.backend.ActivityEntry;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.time.TimeMath;
import com.example.backend.timer.TimerService;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

@Component
public class StopTimerTool implements CopilotTool {

    private final TimerService timers;

    public StopTimerTool(TimerService timers) {
        this.timers = timers;
    }

    @Override
    public String name() {
        return "stop_timer";
    }

    @Override
    public Map<String, Object> spec() {
        return ToolSpec.function(name(),
                "Stop the running timer and save the elapsed time as a tracked entry.",
                Map.of(), List.of());
    }

    @Override
    public ToolResult run(JsonNode args, String userEmail) {
        try {
            ActivityEntry saved = timers.stop(userEmail);
            long minutes = TimeMath.minutesBetween(saved.getStartTime(), saved.getEndTime());
            String summary = "Stopped the timer and logged " + TimeMath.describeDuration(minutes)
                    + " on " + saved.getCategory();
            return ToolResult.done(name(), summary, saved.getId());
        } catch (ResourceNotFoundException err) {
            return ToolResult.text("There is no timer running right now.");
        }
    }
}
