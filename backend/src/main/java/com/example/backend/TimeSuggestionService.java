package com.example.backend;

import org.springframework.stereotype.Service;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.time.format.TextStyle;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class TimeSuggestionService {

    public static final int WEEKS_TO_ANALYZE = 8;
    private static final int MIN_OCCURRENCES = 2;
    private static final DateTimeFormatter HHMM = DateTimeFormatter.ofPattern("HH:mm");

    private final ActivityEntryRepository activityRepo;
    private final DismissedSuggestionRepository dismissedRepo;

    public TimeSuggestionService(ActivityEntryRepository activityRepo, DismissedSuggestionRepository dismissedRepo) {
        this.activityRepo = activityRepo;
        this.dismissedRepo = dismissedRepo;
    }

    private record ParsedEntry(String category, LocalTime start, long durationMinutes) {}

    public record WeeklyPatterns(
            Map<String, Map<String, Integer>> heatmap,
            Map<String, List<TimeSuggestionDTO>> patterns,
            int totalActivities) {}

    public record SuggestionStats(
            long totalEntries,
            long uniqueCategories,
            Map<String, Long> categoryBreakdown,
            double totalHoursTracked,
            double avgHoursPerDay,
            Map<String, Long> dayDistribution,
            String mostActiveDay) {}

    // suggestions for today, based on what the user usually does on this weekday
    public List<TimeSuggestionDTO> getTodaySuggestions(String userEmail) {
        LocalDate today = LocalDate.now();
        DayOfWeek todayDow = today.getDayOfWeek();
        LocalDate cutoff = today.minusWeeks(WEEKS_TO_ANALYZE);
        long totalWeeks = ChronoUnit.WEEKS.between(cutoff, today);
        String todayDayName = todayDow.getDisplayName(TextStyle.FULL, Locale.ENGLISH);

        List<ActivityEntry> allActivities = activityRepo.findByUserEmailOrderByCreatedAtDesc(userEmail);

        // parse times once while grouping, each entry is visited exactly once
        Map<String, List<ParsedEntry>> byCategory = new HashMap<>();
        for (ActivityEntry a : allActivities) {
            LocalDate d = a.getEntryDate();
            if (d == null || a.getCategory() == null) continue;
            if (d.isBefore(cutoff) || !d.isBefore(today)) continue;
            if (d.getDayOfWeek() != todayDow) continue;

            LocalTime start = parseTime(a.getStartTime());
            LocalTime end = parseTime(a.getEndTime());
            if (start == null || end == null) continue;

            long dur = ChronoUnit.MINUTES.between(start, end);
            if (dur < 0) dur += 24 * 60;

            String key = a.getCategory().trim().toLowerCase();
            byCategory.computeIfAbsent(key, k -> new ArrayList<>())
                    .add(new ParsedEntry(a.getCategory(), start, dur));
        }

        Set<String> dismissedKeys = dismissedRepo
                .findByUserEmailAndDismissedDate(userEmail, today)
                .stream()
                .map(DismissedSuggestion::getPatternKey)
                .collect(Collectors.toSet());

        List<TimeSuggestionDTO> suggestions = new ArrayList<>();
        for (Map.Entry<String, List<ParsedEntry>> entry : byCategory.entrySet()) {
            List<ParsedEntry> group = entry.getValue();
            if (group.size() < MIN_OCCURRENCES) continue;

            String patternKey = todayDow.name().toLowerCase() + "_" + entry.getKey().replace(" ", "_");
            if (dismissedKeys.contains(patternKey)) continue;

            String originalCategory = group.get(0).category();
            List<LocalTime> startTimes = group.stream().map(ParsedEntry::start).toList();
            long avgDurMinutes = (long) group.stream().mapToLong(ParsedEntry::durationMinutes).average().orElse(60);
            LocalTime avgStart = averageTime(startTimes);
            LocalTime avgEnd = avgStart.plusMinutes(avgDurMinutes);

            double confidence = Math.min(1.0, (double) group.size() / Math.max(1, totalWeeks) * 1.2);
            confidence = Math.round(confidence * 100.0) / 100.0;

            TimeSuggestionDTO dto = new TimeSuggestionDTO();
            dto.setPatternKey(patternKey);
            dto.setCategory(originalCategory);
            dto.setSuggestedStartTime(avgStart.format(HHMM));
            dto.setSuggestedEndTime(avgEnd.format(HHMM));
            dto.setAvgDurationHours(Math.round(avgDurMinutes / 60.0 * 10.0) / 10.0);
            dto.setOccurrences(group.size());
            dto.setTotalWeeksAnalyzed((int) totalWeeks);
            dto.setConfidence(confidence);
            dto.setDayOfWeek(todayDayName);
            dto.setDescription(buildDescription(originalCategory, group.size(), (int) totalWeeks, todayDow));

            suggestions.add(dto);
        }

        suggestions.sort((a, b) -> Double.compare(b.getConfidence(), a.getConfidence()));
        return suggestions;
    }

    // heatmap of category counts per weekday, plus per-day patterns
    public WeeklyPatterns getWeeklyPatterns(String userEmail) {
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
            weeklyHeatmap.get(day).merge(a.getCategory(), 1, Integer::sum);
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
                    LocalTime s = parseTime(a.getStartTime());
                    LocalTime e = parseTime(a.getEndTime());
                    if (s != null && e != null) {
                        starts.add(s);
                        long d = ChronoUnit.MINUTES.between(s, e);
                        if (d < 0) d += 24 * 60;
                        durations.add(d);
                    }
                }

                if (!starts.isEmpty()) {
                    LocalTime avg = averageTime(starts);
                    dto.setSuggestedStartTime(avg.format(HHMM));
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

        return new WeeklyPatterns(weeklyHeatmap, allDayPatterns, activities.size());
    }

    public SuggestionStats getStats(String userEmail) {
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
            LocalTime s = parseTime(a.getStartTime());
            LocalTime e = parseTime(a.getEndTime());
            if (s != null && e != null) {
                long min = ChronoUnit.MINUTES.between(s, e);
                if (min < 0) min += 24 * 60;
                totalHours += min / 60.0;
            }
        }

        Map<String, Long> dayDistribution = activities.stream()
                .filter(a -> a.getEntryDate() != null)
                .collect(Collectors.groupingBy(
                        a -> a.getEntryDate().getDayOfWeek().getDisplayName(TextStyle.SHORT, Locale.ENGLISH),
                        Collectors.counting()));

        double avgHoursPerDay = totalEntries > 0
                ? Math.round(totalHours / Math.max(1, WEEKS_TO_ANALYZE * 5) * 10.0) / 10.0
                : 0;
        String mostActiveDay = dayDistribution.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("N/A");

        return new SuggestionStats(
                totalEntries,
                uniqueCategories,
                categoryBreakdown,
                Math.round(totalHours * 10.0) / 10.0,
                avgHoursPerDay,
                dayDistribution,
                mostActiveDay);
    }

    // creates an activity from an accepted suggestion, returns the new activity id
    public Long acceptSuggestion(String userEmail, TimeSuggestionDTO suggestion) {
        ActivityEntry entry = new ActivityEntry();
        entry.setUserEmail(userEmail);
        entry.setCategory(suggestion.getCategory() != null ? suggestion.getCategory() : "General");
        entry.setStartTime(suggestion.getSuggestedStartTime());
        entry.setEndTime(suggestion.getSuggestedEndTime());
        entry.setEntryDate(LocalDate.now());
        entry.setCreatedAt(LocalDateTime.now());
        entry.setUpdatedAt(LocalDateTime.now());

        return activityRepo.save(entry).getId();
    }

    // hides a suggestion for the rest of today; returns true if it was newly dismissed
    public boolean dismissSuggestion(String userEmail, String patternKey) {
        LocalDate today = LocalDate.now();
        if (dismissedRepo.existsByUserEmailAndPatternKeyAndDismissedDate(userEmail, patternKey, today)) {
            return false;
        }
        dismissedRepo.save(new DismissedSuggestion(userEmail, patternKey, today));
        return true;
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

    // average of a set of times, rounded to the nearest 15 minutes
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
