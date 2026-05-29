package com.example.backend.gamification.service;

import com.example.backend.Timesheet;
import com.example.backend.TimesheetEntry;
import com.example.backend.TimesheetEntryRepository;
import com.example.backend.TimesheetRepository;
import com.example.backend.TimesheetStatus;
import com.example.demo.model.User;
import java.time.Clock;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.DoubleSummaryStatistics;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;
import org.springframework.stereotype.Component;

@Component
public class UserMetricsCalculator {

    private final TimesheetRepository timesheetRepository;
    private final TimesheetEntryRepository timesheetEntryRepository;
    private final Clock clock;

    public UserMetricsCalculator(
            TimesheetRepository timesheetRepository,
            TimesheetEntryRepository timesheetEntryRepository,
            Clock clock
    ) {
        this.timesheetRepository = timesheetRepository;
        this.timesheetEntryRepository = timesheetEntryRepository;
        this.clock = clock;
    }

    public UserMetrics build(User user) {
        String email = user.getEmail();
        List<Timesheet> timesheets = timesheetRepository.findBySubmittedBy(email);
        List<TimesheetEntry> entries = timesheetEntryRepository.findByTimesheetSubmittedBy(email);

        LocalDate today = LocalDate.now(clock);
        LocalDate sevenDaysAgo = today.minusDays(6);
        LocalDate thirtyDaysAgo = today.minusDays(29);

        DoubleSummaryStatistics hoursStats = entries.stream()
                .mapToDouble(TimesheetEntry::getHours)
                .summaryStatistics();

        double weeklyHours = entries.stream()
                .filter(entry -> !entry.getDate().isBefore(sevenDaysAgo))
                .mapToDouble(TimesheetEntry::getHours)
                .sum();

        double hoursLastThirtyDays = entries.stream()
                .filter(entry -> !entry.getDate().isBefore(thirtyDaysAgo))
                .mapToDouble(TimesheetEntry::getHours)
                .sum();

        double todayHours = entries.stream()
                .filter(entry -> entry.getDate().isEqual(today))
                .mapToDouble(TimesheetEntry::getHours)
                .sum();

        int entriesLastSevenDays = (int) entries.stream()
                .filter(entry -> !entry.getDate().isBefore(sevenDaysAgo))
                .count();

        StreakData streakData = calculateStreak(entries, today);

        long approvedTimesheets = timesheets.stream()
                .filter(ts -> ts.getStatus() == TimesheetStatus.APPROVED)
                .count();

        return new UserMetrics(
                email,
                hoursStats.getSum(),
                weeklyHours,
                hoursLastThirtyDays,
                todayHours,
                entries.size(),
                entriesLastSevenDays,
                (int) approvedTimesheets,
                timesheets.size(),
                streakData.currentStreak(),
                streakData.longestStreak()
        );
    }

    private StreakData calculateStreak(List<TimesheetEntry> entries, LocalDate today) {
        if (entries.isEmpty()) {
            return new StreakData(0, 0);
        }

        Map<LocalDate, Long> activityByDate = entries.stream()
                .collect(Collectors.groupingBy(TimesheetEntry::getDate, Collectors.counting()));

        List<LocalDate> sortedDates = activityByDate.keySet().stream()
                .sorted()
                .toList();

        int longest = 0;
        int streak = 1;

        for (int i = 1; i < sortedDates.size(); i++) {
            LocalDate previous = sortedDates.get(i - 1);
            LocalDate currentDate = sortedDates.get(i);
            if (ChronoUnit.DAYS.between(previous, currentDate) == 1) {
                streak++;
            } else {
                longest = Math.max(longest, streak);
                streak = 1;
            }
        }
        longest = Math.max(longest, streak);

        int current = 0;
        LocalDate cursor = today;
        while (activityByDate.containsKey(cursor)) {
            current++;
            cursor = cursor.minusDays(1);
        }

        return new StreakData(current, longest);
    }

    private record StreakData(int currentStreak, int longestStreak) {
    }
}
