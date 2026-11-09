package com.example.backend.copilot.tools;

import com.example.backend.review.WeeklyReviewService;
import com.example.backend.review.WeeklyReviewService.DayReview;
import com.example.backend.review.WeeklyReviewService.WeekReview;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import static com.example.backend.copilot.tools.ToolSpec.prop;

@Component
public class WeekSummaryTool implements CopilotTool {

    private final WeeklyReviewService reviews;

    public WeekSummaryTool(WeeklyReviewService reviews) {
        this.reviews = reviews;
    }

    @Override
    public String name() {
        return "week_summary";
    }

    @Override
    public Map<String, Object> spec() {
        return ToolSpec.function(name(),
                "Summarise a week of tracked time, including days that look empty or short and hours that cannot be invoiced.",
                Map.of(
                    "weekStart", prop("string", "Any date inside the week, YYYY-MM-DD. Defaults to this week.")
                ), List.of());
    }

    @Override
    public ToolResult run(JsonNode args, String userEmail) {
        LocalDate weekStart = reviews.weekStartFor(userEmail, ToolArgs.text(args, "weekStart"));
        WeekReview review = reviews.review(userEmail, weekStart);

        StringBuilder sb = new StringBuilder("Week of " + review.weekStart() + " to " + review.weekEnd() + ":\n");
        sb.append("Tracked ").append(review.totalHours()).append("h across ")
          .append(review.entryCount()).append(" entries. Billable ")
          .append(review.billableHours()).append("h (").append(review.billablePercent()).append("%), worth ")
          .append(review.billableAmount()).append(".\n");

        for (String highlight : review.highlights()) {
            sb.append("- ").append(highlight).append("\n");
        }

        sb.append("Day by day: ");
        for (DayReview day : review.days()) {
            sb.append(day.dayName(), 0, 3).append(" ").append(day.hours()).append("h");
            if (!day.flags().isEmpty()) sb.append("(").append(String.join("/", day.flags())).append(")");
            sb.append("  ");
        }
        return ToolResult.text(sb.toString());
    }
}
