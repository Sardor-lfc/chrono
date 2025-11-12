package com.example.backend.gamification.dto;

public record GamificationUserStatsDto(
        int totalPoints,
        int level,
        int nextLevelPoints,
        int currentStreak,
        int longestStreak,
        int totalAchievements,
        int weeklyScore,
        int rank,
        int productivity
) {
}

