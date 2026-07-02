package com.example.backend;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.format.TextStyle;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;

@RestController
@RequestMapping("/api/time-suggestions")
public class TimeSuggestionController {

    private static final Logger logger = LoggerFactory.getLogger(TimeSuggestionController.class);

    private final TimeSuggestionService service;

    public TimeSuggestionController(TimeSuggestionService service) {
        this.service = service;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping("/today")
    public ResponseEntity<Map<String, Object>> getTodaySuggestions() {
        String userEmail = getCurrentUserEmail();
        LocalDate today = LocalDate.now();
        String todayDayName = today.getDayOfWeek().getDisplayName(TextStyle.FULL, Locale.ENGLISH);

        List<TimeSuggestionDTO> suggestions = service.getTodaySuggestions(userEmail);

        Map<String, Object> result = new HashMap<>();
        result.put("suggestions", suggestions);
        result.put("date", today.toString());
        result.put("dayOfWeek", todayDayName);
        result.put("weeksAnalyzed", TimeSuggestionService.WEEKS_TO_ANALYZE);
        result.put("totalPatternsFound", suggestions.size());

        logger.info("Generated {} suggestions for user {} on {}", suggestions.size(), userEmail, today.getDayOfWeek());
        return ResponseEntity.ok(result);
    }

    @GetMapping("/patterns")
    public ResponseEntity<Map<String, Object>> getWeeklyPatterns() {
        String userEmail = getCurrentUserEmail();
        TimeSuggestionService.WeeklyPatterns patterns = service.getWeeklyPatterns(userEmail);

        Map<String, Object> result = new HashMap<>();
        result.put("weeklyHeatmap", patterns.heatmap());
        result.put("patterns", patterns.patterns());
        result.put("weeksAnalyzed", TimeSuggestionService.WEEKS_TO_ANALYZE);
        result.put("totalActivities", patterns.totalActivities());

        return ResponseEntity.ok(result);
    }

    @PostMapping("/accept")
    public ResponseEntity<Map<String, Object>> acceptSuggestion(@RequestBody TimeSuggestionDTO suggestion) {
        String userEmail = getCurrentUserEmail();
        Long activityId = service.acceptSuggestion(userEmail, suggestion);
        logger.info("Accepted suggestion '{}' for user {}, created activity {}", suggestion.getPatternKey(), userEmail, activityId);

        Map<String, Object> result = new HashMap<>();
        result.put("activityId", activityId);
        result.put("message", "Activity created from suggestion");
        return ResponseEntity.ok(result);
    }

    @PostMapping("/dismiss")
    public ResponseEntity<Map<String, String>> dismissSuggestion(@RequestBody Map<String, String> body) {
        String userEmail = getCurrentUserEmail();
        String patternKey = body.get("patternKey");

        if (patternKey == null || patternKey.isBlank()) {
            return ResponseEntity.badRequest().build();
        }

        if (service.dismissSuggestion(userEmail, patternKey)) {
            logger.info("Dismissed suggestion '{}' for user {}", patternKey, userEmail);
        }

        Map<String, String> result = new HashMap<>();
        result.put("message", "Suggestion dismissed for today");
        return ResponseEntity.ok(result);
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getSuggestionStats() {
        String userEmail = getCurrentUserEmail();
        TimeSuggestionService.SuggestionStats stats = service.getStats(userEmail);

        Map<String, Object> result = new HashMap<>();
        result.put("totalEntries", stats.totalEntries());
        result.put("uniqueCategories", stats.uniqueCategories());
        result.put("categoryBreakdown", stats.categoryBreakdown());
        result.put("totalHoursTracked", stats.totalHoursTracked());
        result.put("avgHoursPerDay", stats.avgHoursPerDay());
        result.put("dayDistribution", stats.dayDistribution());
        result.put("weeksAnalyzed", TimeSuggestionService.WEEKS_TO_ANALYZE);
        result.put("mostActiveDay", stats.mostActiveDay());

        return ResponseEntity.ok(result);
    }
}
