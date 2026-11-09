package com.example.backend.copilot.tools;

import com.example.backend.ActivityEntry;
import com.example.backend.ActivityService;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import static com.example.backend.copilot.tools.ToolSpec.prop;

@Component
public class LogTimeTool implements CopilotTool {

    private final ActivityService activities;

    public LogTimeTool(ActivityService activities) {
        this.activities = activities;
    }

    @Override
    public String name() {
        return "log_time";
    }

    @Override
    public Map<String, Object> spec() {
        return ToolSpec.function(name(),
                "Record a block of tracked time for the user. Confirm the details with the user before calling this.",
                Map.of(
                    "category", prop("string", "What the time was spent on, e.g. 'Frontend development'."),
                    "startTime", prop("string", "Start time in 24h HH:mm format."),
                    "endTime", prop("string", "End time in 24h HH:mm format."),
                    "date", prop("string", "Date in YYYY-MM-DD. Defaults to today if omitted."),
                    "projectName", prop("string", "Project the time belongs to, if they named one."),
                    "billable", prop("boolean", "Whether these hours are billable to a client.")
                ), List.of("category", "startTime", "endTime"));
    }

    @Override
    public ToolResult run(JsonNode args, String userEmail) {
        String category = ToolArgs.text(args, "category");
        String start = ToolArgs.text(args, "startTime");
        String end = ToolArgs.text(args, "endTime");
        if (category == null || start == null || end == null) {
            return ToolResult.text("Missing category, startTime or endTime, can't log this.");
        }

        ActivityEntry entry = new ActivityEntry(start, end, category);
        entry.setProjectName(ToolArgs.text(args, "projectName"));
        entry.setBillable(Boolean.TRUE.equals(ToolArgs.flag(args, "billable")));
        String date = ToolArgs.text(args, "date");
        if (date != null) {
            try {
                entry.setEntryDate(LocalDate.parse(date));
            } catch (Exception err) {
                return ToolResult.text("Couldn't read the date '" + date + "', expected YYYY-MM-DD.");
            }
        }

        ActivityEntry saved = activities.create(entry, userEmail);
        String summary = "Logged " + category + " from " + start + " to " + end + " on " + saved.getEntryDate();
        return ToolResult.done(name(), summary, saved.getId());
    }
}
