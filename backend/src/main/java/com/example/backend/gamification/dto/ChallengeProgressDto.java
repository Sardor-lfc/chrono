package com.example.backend.gamification.dto;

import java.time.OffsetDateTime;

public record ChallengeProgressDto(
        Long id,
        String code,
        String title,
        String description,
        String type,
        String difficulty,
        int currentProgress,
        int targetValue,
        boolean completed,
        OffsetDateTime completedAt,
        int rewardPoints,
        OffsetDateTime startDate,
        OffsetDateTime endDate,
        boolean active,
        long participants,
        String iconKey
) {
}

