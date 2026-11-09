package com.example.backend.review;

import java.time.LocalDate;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.backend.TimeSuggestionDTO;
import com.example.backend.TimeSuggestionService;
import com.example.backend.review.WeeklyReviewService.WeekReview;
import com.example.demo.config.CurrentUser;

@RestController
@RequestMapping("/api/weekly-review")
public class WeeklyReviewController {

    private final WeeklyReviewService service;
    private final TimeSuggestionService suggestions;
    private final CurrentUser currentUser;

    public WeeklyReviewController(WeeklyReviewService service, TimeSuggestionService suggestions, CurrentUser currentUser) {
        this.service = service;
        this.suggestions = suggestions;
        this.currentUser = currentUser;
    }

    @GetMapping
    public ResponseEntity<WeekReview> review(@RequestParam(required = false) String weekStart) {
        String userEmail = currentUser.email();
        LocalDate start = service.weekStartFor(userEmail, weekStart);
        return ResponseEntity.ok(service.review(userEmail, start));
    }

    @PostMapping("/fill")
    public ResponseEntity<Map<String, Object>> fill(@RequestBody FillRequest request) {
        String userEmail = currentUser.email();
        LocalDate date = LocalDate.parse(request.getDate());
        Long activityId = suggestions.acceptSuggestion(userEmail, request.getSuggestion(), date);

        return ResponseEntity.ok(Map.of(
                "activityId", activityId,
                "date", date.toString(),
                "message", "Added to " + date));
    }

    public static class FillRequest {
        private String date;
        private TimeSuggestionDTO suggestion;

        public String getDate() {
            return date;
        }

        public void setDate(String date) {
            this.date = date;
        }

        public TimeSuggestionDTO getSuggestion() {
            return suggestion;
        }

        public void setSuggestion(TimeSuggestionDTO suggestion) {
            this.suggestion = suggestion;
        }
    }
}
