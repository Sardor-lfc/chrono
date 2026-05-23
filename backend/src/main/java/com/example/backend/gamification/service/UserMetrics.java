package com.example.backend.gamification.service;

// snapshot of a user's timesheet activity used to drive achievements, challenges and the leaderboard
public record UserMetrics(
        String email,
        double totalHours,
        double weeklyHours,
        double hoursLastThirtyDays,
        double todayHours,
        int totalEntries,
        int entriesLastSevenDays,
        int approvedTimesheets,
        int totalTimesheets,
        int currentStreak,
        int longestStreak
) {
    // used for team members who don't have a user account, so we estimate from their weekly hours
    static UserMetrics anonymous(String email, int weeklyHours) {
        return new UserMetrics(
                email,
                weeklyHours * 1.0,
                weeklyHours * 1.0,
                weeklyHours * 4.0,
                weeklyHours / 5.0,
                weeklyHours,
                weeklyHours,
                Math.min(weeklyHours / 10, 10),
                Math.max(weeklyHours / 40, 1),
                Math.min(weeklyHours / 5, 10),
                Math.min(weeklyHours / 2, 20)
        );
    }
}
