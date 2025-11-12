package com.example.backend.gamification.dto;

import java.time.OffsetDateTime;

public record AchievementProgressDto(
        Long id,
        String code,
        String title,
        String description,
        String category,
        String rarity,
        String iconKey,
        int currentProgress,
        int targetValue,
        boolean unlocked,
        OffsetDateTime unlockedAt,
        int pointsReward,
        boolean repeatable
) {
}

