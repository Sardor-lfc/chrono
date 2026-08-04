package com.example.backend.review;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.format.TextStyle;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.example.backend.ActivityEntry;
import com.example.backend.ActivityService;
import com.example.backend.TimeSuggestionDTO;
import com.example.backend.TimeSuggestionService;
import com.example.backend.time.TimeMath;
import com.example.backend.time.UserZone;

// people open this on Friday when the timesheet is due and can't remember Tuesday, so it
// reports what's missing rather than what's there
@Service
public class WeeklyReviewService {

    static final String FLAG_EMPTY = "empty";
    static final String FLAG_SHORT = "short";
    static final String FLAG_UNTAGGED = "untagged";

    private final ActivityService activities;
    private final TimeSuggestionService suggestions;
    private final UserZone zones;

    @Value("${chrono.review.target-hours-per-day:6}")
    private double targetHoursPerDay;

    public WeeklyReviewService(ActivityService activities,
                               TimeSuggestionService suggestions,
                               UserZone zones) {
        this.activities = activities;
        this.suggestions = suggestions;
        this.zones = zones;
    }

    public record DayReview(
            LocalDate date,
            String dayName,
            boolean weekend,
            boolean future,
            double hours,
            double billableHours,
            double billableAmount,
            int entryCount,
            int untaggedCount,
            List<String> flags,
            List<TimeSuggestionDTO> suggestions) {
    }

    public record WeekReview(
            LocalDate weekStart,
            LocalDate weekEnd,
            double targetHoursPerDay,
            double totalHours,
            double billableHours,
            double billableAmount,
            double billablePercent,
            int entryCount,
            int untaggedCount,
            int emptyWeekdays,
            int shortWeekdays,
            List<DayReview> days,
            List<String> highlights) {
    }

    public LocalDate weekStartFor(String userEmail, String requested) {
        LocalDate anchor = requested == null || requested.isBlank()
                ? zones.today(userEmail)
                : LocalDate.parse(requested);
        return anchor.with(DayOfWeek.MONDAY);
    }

    public WeekReview review(String userEmail, LocalDate weekStart) {
        LocalDate weekEnd = weekStart.plusDays(6);
        LocalDate today = zones.today(userEmail);

        List<ActivityEntry> entries = activities.between(userEmail, weekStart, weekEnd);

        List<DayReview> days = new ArrayList<>();
        double totalHours = 0;
        double billableHours = 0;
        double billableAmount = 0;
        int entryCount = 0;
        int untaggedTotal = 0;
        int emptyWeekdays = 0;
        int shortWeekdays = 0;

        for (int offset = 0; offset < 7; offset++) {
            LocalDate date = weekStart.plusDays(offset);
            boolean weekend = date.getDayOfWeek() == DayOfWeek.SATURDAY || date.getDayOfWeek() == DayOfWeek.SUNDAY;
            boolean future = date.isAfter(today);

            List<ActivityEntry> onDay = entries.stream()
                    .filter(e -> date.equals(e.getEntryDate()))
                    .toList();

            double dayHours = 0;
            double dayBillableHours = 0;
            double dayBillableAmount = 0;
            int untagged = 0;

            for (ActivityEntry entry : onDay) {
                double hours = entry.durationHours();
                dayHours += hours;
                if (entry.isBillable()) {
                    dayBillableHours += hours;
                    dayBillableAmount += entry.billableAmount();
                }
                if (isUntagged(entry)) untagged++;
            }

            List<String> flags = new ArrayList<>();
            if (!weekend && !future) {
                if (onDay.isEmpty()) {
                    flags.add(FLAG_EMPTY);
                    emptyWeekdays++;
                } else if (dayHours < targetHoursPerDay) {
                    flags.add(FLAG_SHORT);
                    shortWeekdays++;
                }
            }
            if (untagged > 0) flags.add(FLAG_UNTAGGED);

            // only bother suggesting for days that are actually missing something
            List<TimeSuggestionDTO> daySuggestions = flags.contains(FLAG_EMPTY) || flags.contains(FLAG_SHORT)
                    ? suggestions.suggestionsFor(userEmail, date, false)
                    : List.of();

            days.add(new DayReview(
                    date,
                    date.getDayOfWeek().getDisplayName(TextStyle.FULL, Locale.ENGLISH),
                    weekend,
                    future,
                    TimeMath.roundHours(dayHours),
                    TimeMath.roundHours(dayBillableHours),
                    round(dayBillableAmount),
                    onDay.size(),
                    untagged,
                    flags,
                    daySuggestions));

            totalHours += dayHours;
            billableHours += dayBillableHours;
            billableAmount += dayBillableAmount;
            entryCount += onDay.size();
            untaggedTotal += untagged;
        }

        double billablePercent = totalHours > 0 ? Math.round(billableHours / totalHours * 1000.0) / 10.0 : 0;

        return new WeekReview(
                weekStart,
                weekEnd,
                targetHoursPerDay,
                TimeMath.roundHours(totalHours),
                TimeMath.roundHours(billableHours),
                round(billableAmount),
                billablePercent,
                entryCount,
                untaggedTotal,
                emptyWeekdays,
                shortWeekdays,
                days,
                buildHighlights(emptyWeekdays, shortWeekdays, untaggedTotal, billableHours, totalHours));
    }

    private List<String> buildHighlights(int emptyWeekdays, int shortWeekdays, int untagged,
                                         double billableHours, double totalHours) {
        List<String> highlights = new ArrayList<>();

        if (emptyWeekdays > 0) {
            highlights.add(emptyWeekdays == 1
                    ? "1 weekday has nothing logged at all."
                    : emptyWeekdays + " weekdays have nothing logged at all.");
        }
        if (shortWeekdays > 0) {
            highlights.add(shortWeekdays + (shortWeekdays == 1 ? " day is" : " days are")
                    + " below your daily target.");
        }
        if (untagged > 0) {
            highlights.add(untagged + (untagged == 1 ? " entry has" : " entries have")
                    + " no project or client, so none of it can be invoiced.");
        }
        if (totalHours > 0 && billableHours == 0) {
            highlights.add("None of this week's hours are marked billable.");
        }
        if (highlights.isEmpty() && totalHours > 0) {
            highlights.add("Nothing looks missing this week.");
        }

        return highlights;
    }

    private boolean isUntagged(ActivityEntry entry) {
        boolean noProject = entry.getProjectName() == null || entry.getProjectName().isBlank();
        boolean noClient = entry.getClientName() == null || entry.getClientName().isBlank();
        return noProject && noClient;
    }

    private double round(double value) {
        return Math.round(value * 100.0) / 100.0;
    }
}
