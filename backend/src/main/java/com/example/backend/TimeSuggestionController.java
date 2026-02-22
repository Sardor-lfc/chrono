package com.example.backend;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.time.format.TextStyle;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/time-suggestions")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class TimeSuggestionController {

    private static final Logger logger = LoggerFactory.getLogger(TimeSuggestionController.class);
    private static final int WEEKS_TO_ANALYZE = 8;
    private static final int MIN_OCCURRENCES = 2;

    private final ActivityEntryRepository activityRepo;
    private final TaskEntryRepository taskRepo;
    private final DismissedSuggestionRepository dismissedRepo;

    public TimeSuggestionController(
            ActivityEntryRepository activityRepo,
            TaskEntryRepository taskRepo,
            DismissedSuggestionRepository dismissedRepo) {
        this.activityRepo = activityRepo;
        this.taskRepo = taskRepo;
        this.dismissedRepo = dismissedRepo;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping("/today")
    public ResponseEntity<Map<String, Object>> getTodaySuggestions() {
        String userEmail = getCurrentUserEmail();
        LocalDate today = LocalDate.now();
        DayOfWeek todayDow = today.getDayOfWeek();

        List<ActivityEntry> allActivities = activityRepo.findByUserEmailOrderByCreatedAtDesc(userEmail);

        LocalDate cutoff = today.minusWeeks(WEEKS_TO_ANALYZE);
        List<ActivityEntry> recentActivities = allActivities.stream()
                .filter(a -> a.getEntryDate() != null && !a.getEntryDate().isBefore(cutoff) && a.getEntryDate().isBefore(today))
                .collect(Collectors.toList());

        Map<String, List<ActivityEntry>> byDayAndCategory = new HashMap<>();
        for (ActivityEntry a : recentActivities) {
            if (a.getEntryDate() == null || a.getCategory() == null) continue;
            DayOfWeek dow = a.getEntryDate().getDayOfWeek();
            if (dow != todayDow) continue;

            String key = a.getCategory().trim().toLowerCase();
            byDayAndCategory.computeIfAbsent(key, k -> new ArrayList<>()).add(a);
        }

        Set<String> dismissedKeys = dismissedRepo
                .findByUserEmailAndDismissedDate(userEmail, today)
                .stream()
                .map(DismissedSuggestion::getPatternKey)
                .collect(Collectors.toSet());

        List<TimeSuggestionDTO> suggestions = new ArrayList<>();

        for (Map.Entry<String, List<ActivityEntry>> entry : byDayAndCategory.entrySet()) {
            List<ActivityEntry> group = entry.getValue();
            if (group.size() < MIN_OCCURRENCES) continue;

            String originalCategory = group.get(0).getCategory();
            String patternKey = todayDow.name().toLowerCase() + "_" + entry.getKey().replace(" ", "_");

            if (dismissedKeys.contains(patternKey)) continue;

            List<LocalTime> startTimes = new ArrayList<>();
            List<LocalTime> endTimes = new ArrayList<>();
            List<Long> durationsMinutes = new ArrayList<>();

            for (ActivityEntry a : group) {
                try {
                    LocalTime start = parseTime(a.getStartTime());
                    LocalTime end = parseTime(a.getEndTime());
                    if (start != null && end != null) {
                        startTimes.add(start);
                        endTimes.add(end);
                        long dur = ChronoUnit.MINUTES.between(start, end);
                        if (dur < 0) dur += 24 * 60;
                        durationsMinutes.add(dur);
                    }
                } catch (Exception ignored) {}
            }

            if (startTimes.isEmpty()) continue;

            LocalTime avgStart = averageTime(startTimes);
            long avgDurMinutes = (long) durationsMinutes.stream().mapToLong(Long::longValue).average().orElse(60);
            LocalTime avgEnd = avgStart.plusMinutes(avgDurMinutes);

            long totalWeeks = ChronoUnit.WEEKS.between(cutoff, today);
            double confidence = Math.min(1.0, (double) group.size() / Math.max(1, totalWeeks) * 1.2);
            confidence = Math.round(confidence * 100.0) / 100.0;

            TimeSuggestionDTO dto = new TimeSuggestionDTO();
            dto.setPatternKey(patternKey);
            dto.setCategory(originalCategory);
            dto.setSuggestedStartTime(avgStart.format(DateTimeFormatter.ofPattern("HH:mm")));
            dto.setSuggestedEndTime(avgEnd.format(DateTimeFormatter.ofPattern("HH:mm")));
            dto.setAvgDurationHours(Math.round(avgDurMinutes / 60.0 * 10.0) / 10.0);
            dto.setOccurrences(group.size());
            dto.setTotalWeeksAnalyzed((int) totalWeeks);
            dto.setConfidence(confidence);
            dto.setDayOfWeek(todayDow.getDisplayName(TextStyle.FULL, Locale.ENGLISH));
            dto.setDescription(buildDescription(originalCategory, group.size(), (int) totalWeeks, todayDow));

            suggestions.add(dto);
        }

        suggestions.sort((a, b) -> Double.compare(b.getConfidence(), a.getConfidence()));

        Map<String, Object> result = new HashMap<>();
        result.put("suggestions", suggestions);
        result.put("date", today.toString());
        result.put("dayOfWeek", todayDow.getDisplayName(TextStyle.FULL, Locale.ENGLISH));
        result.put("weeksAnalyzed", WEEKS_TO_ANALYZE);
        result.put("totalPatternsFound", suggestions.size());

        logger.info("Generated {} suggestions for user {} on {}", suggestions.size(), userEmail, todayDow);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/patterns")
    public ResponseEntity<Map<String, Object>> getWeeklyPatterns() {
        String userEmail = getCurrentUserEmail();
        LocalDate today = LocalDate.now();
        LocalDate cutoff = today.minusWeeks(WEEKS_TO_ANALYZE);

        List<ActivityEntry> activities = activityRepo.findByUserEmailOrderByCreatedAtDesc(userEmail).stream()
                .filter(a -> a.getEntryDate() != null && !a.getEntryDate().isBefore(cutoff))
                .collect(Collectors.toList());

        Map<String, Map<String, Integer>> weeklyHeatmap = new LinkedHashMap<>();
        for (DayOfWeek dow : DayOfWeek.values()) {
            weeklyHeatmap.put(dow.getDisplayName(TextStyle.SHORT, Locale.ENGLISH), new LinkedHashMap<>());
        }

        for (ActivityEntry a : activities) {
            if (a.getEntryDate() == null || a.getCategory() == null) continue;
            String day = a.getEntryDate().getDayOfWeek().getDisplayName(TextStyle.SHORT, Locale.ENGLISH);
            String cat = a.getCategory();
            weeklyHeatmap.get(day).merge(cat, 1, Integer::sum);
        }

        Map<String, List<TimeSuggestionDTO>> allDayPatterns = new LinkedHashMap<>();
        for (DayOfWeek dow : DayOfWeek.values()) {
            String dayName = dow.getDisplayName(TextStyle.FULL, Locale.ENGLISH);
            List<ActivityEntry> dayActivities = activities.stream()
                    .filter(a -> a.getEntryDate() != null && a.getEntryDate().getDayOfWeek() == dow)
                    .collect(Collectors.toList());

            Map<String, List<ActivityEntry>> byCategory = dayActivities.stream()
                    .filter(a -> a.getCategory() != null)
                    .collect(Collectors.groupingBy(a -> a.getCategory().trim().toLowerCase()));

            List<TimeSuggestionDTO> patterns = new ArrayList<>();
            for (Map.Entry<String, List<ActivityEntry>> entry : byCategory.entrySet()) {
                if (entry.getValue().size() < MIN_OCCURRENCES) continue;

                String originalCat = entry.getValue().get(0).getCategory();
                TimeSuggestionDTO dto = new TimeSuggestionDTO();
                dto.setCategory(originalCat);
                dto.setOccurrences(entry.getValue().size());
                dto.setDayOfWeek(dayName);

                List<LocalTime> starts = new ArrayList<>();
                List<Long> durations = new ArrayList<>();
                for (ActivityEntry a : entry.getValue()) {
                    try {
                        LocalTime s = parseTime(a.getStartTime());
                        LocalTime e = parseTime(a.getEndTime());
                        if (s != null && e != null) {
                            starts.add(s);
                            long d = ChronoUnit.MINUTES.between(s, e);
                            if (d < 0) d += 24 * 60;
                            durations.add(d);
                        }
                    } catch (Exception ignored) {}
                }

                if (!starts.isEmpty()) {
                    LocalTime avg = averageTime(starts);
                    dto.setSuggestedStartTime(avg.format(DateTimeFormatter.ofPattern("HH:mm")));
                    double avgDur = durations.stream().mapToLong(Long::longValue).average().orElse(60);
                    dto.setAvgDurationHours(Math.round(avgDur / 60.0 * 10.0) / 10.0);
                }

                long totalWeeks = ChronoUnit.WEEKS.between(cutoff, today);
                dto.setTotalWeeksAnalyzed((int) totalWeeks);
                dto.setConfidence(Math.min(1.0, (double) entry.getValue().size() / Math.max(1, totalWeeks) * 1.2));
                patterns.add(dto);
            }

            patterns.sort((a, b) -> Double.compare(b.getConfidence(), a.getConfidence()));
            allDayPatterns.put(dayName, patterns);
        }

        Map<String, Object> result = new HashMap<>();
        result.put("weeklyHeatmap", weeklyHeatmap);
        result.put("patterns", allDayPatterns);
        result.put("weeksAnalyzed", WEEKS_TO_ANALYZE);
        result.put("totalActivities", activities.size());

        return ResponseEntity.ok(result);
    }

    @PostMapping("/accept")
    public ResponseEntity<Map<String, Object>> acceptSuggestion(@RequestBody TimeSuggestionDTO suggestion) {
        String userEmail = getCurrentUserEmail();
        LocalDate today = LocalDate.now();

        ActivityEntry entry = new ActivityEntry();
        entry.setUserEmail(userEmail);
        entry.setCategory(suggestion.getCategory() != null ? suggestion.getCategory() : "General");
        entry.setStartTime(suggestion.getSuggestedStartTime());
        entry.setEndTime(suggestion.getSuggestedEndTime());
        entry.setEntryDate(today);
        entry.setCreatedAt(LocalDateTime.now());
        entry.setUpdatedAt(LocalDateTime.now());

        ActivityEntry saved = activityRepo.save(entry);
        logger.info("Accepted suggestion '{}' for user {}, created activity {}", suggestion.getPatternKey(), userEmail, saved.getId());

        Map<String, Object> result = new HashMap<>();
        result.put("activityId", saved.getId());
        result.put("message", "Activity created from suggestion");
        return ResponseEntity.ok(result);
    }

    @PostMapping("/dismiss")
    public ResponseEntity<Map<String, String>> dismissSuggestion(@RequestBody Map<String, String> body) {
        String userEmail = getCurrentUserEmail();
        String patternKey = body.get("patternKey");
        LocalDate today = LocalDate.now();

        if (patternKey == null || patternKey.isBlank()) {
            return ResponseEntity.badRequest().build();
        }

        if (!dismissedRepo.existsByUserEmailAndPatternKeyAndDismissedDate(userEmail, patternKey, today)) {
            DismissedSuggestion dismissed = new DismissedSuggestion(userEmail, patternKey, today);
            dismissedRepo.save(dismissed);
            logger.info("Dismissed suggestion '{}' for user {}", patternKey, userEmail);
        }

        Map<String, String> result = new HashMap<>();
        result.put("message", "Suggestion dismissed for today");
        return ResponseEntity.ok(result);
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getSuggestionStats() {
        String userEmail = getCurrentUserEmail();
        LocalDate today = LocalDate.now();
        LocalDate cutoff = today.minusWeeks(WEEKS_TO_ANALYZE);

        List<ActivityEntry> activities = activityRepo.findByUserEmailOrderByCreatedAtDesc(userEmail).stream()
                .filter(a -> a.getEntryDate() != null && !a.getEntryDate().isBefore(cutoff))
                .collect(Collectors.toList());

        long totalEntries = activities.size();
        long uniqueCategories = activities.stream()
                .map(ActivityEntry::getCategory)
                .filter(Objects::nonNull)
                .distinct()
                .count();

        Map<String, Long> categoryBreakdown = activities.stream()
                .filter(a -> a.getCategory() != null)
                .collect(Collectors.groupingBy(ActivityEntry::getCategory, Collectors.counting()));

        double totalHours = 0;
        for (ActivityEntry a : activities) {
            try {
                LocalTime s = parseTime(a.getStartTime());
                LocalTime e = parseTime(a.getEndTime());
                if (s != null && e != null) {
                    long min = ChronoUnit.MINUTES.between(s, e);
                    if (min < 0) min += 24 * 60;
                    totalHours += min / 60.0;
                }
            } catch (Exception ignored) {}
        }

        Map<String, Long> dayDistribution = activities.stream()
                .filter(a -> a.getEntryDate() != null)
                .collect(Collectors.groupingBy(
                        a -> a.getEntryDate().getDayOfWeek().getDisplayName(TextStyle.SHORT, Locale.ENGLISH),
                        Collectors.counting()
                ));

        Map<String, Object> stats = new HashMap<>();
        stats.put("totalEntries", totalEntries);
        stats.put("uniqueCategories", uniqueCategories);
        stats.put("categoryBreakdown", categoryBreakdown);
        stats.put("totalHoursTracked", Math.round(totalHours * 10.0) / 10.0);
        stats.put("avgHoursPerDay", totalEntries > 0 ? Math.round(totalHours / Math.max(1, WEEKS_TO_ANALYZE * 5) * 10.0) / 10.0 : 0);
        stats.put("dayDistribution", dayDistribution);
        stats.put("weeksAnalyzed", WEEKS_TO_ANALYZE);
        stats.put("mostActiveDay", dayDistribution.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("N/A"));

        return ResponseEntity.ok(stats);
    }

    private LocalTime parseTime(String timeStr) {
        if (timeStr == null || timeStr.isBlank()) return null;
        try {
            if (timeStr.contains("T")) {
                return LocalTime.parse(timeStr.substring(timeStr.indexOf("T") + 1).substring(0, 5));
            }
            return LocalTime.parse(timeStr.length() > 5 ? timeStr.substring(0, 5) : timeStr);
        } catch (Exception e) {
            return null;
        }
    }

    private LocalTime averageTime(List<LocalTime> times) {
        if (times.isEmpty()) return LocalTime.of(9, 0);
        long totalMinutes = times.stream()
                .mapToLong(t -> t.getHour() * 60L + t.getMinute())
                .sum();
        long avg = totalMinutes / times.size();
        int roundedMinutes = (int) (Math.round(avg / 15.0) * 15);
        return LocalTime.of(Math.min(23, roundedMinutes / 60), roundedMinutes % 60);
    }

    private String buildDescription(String category, int occurrences, int totalWeeks, DayOfWeek dow) {
        String dayName = dow.getDisplayName(TextStyle.FULL, Locale.ENGLISH);
        return String.format("You've done \"%s\" on %d out of %d %ss", category, occurrences, totalWeeks, dayName);
    }
}
