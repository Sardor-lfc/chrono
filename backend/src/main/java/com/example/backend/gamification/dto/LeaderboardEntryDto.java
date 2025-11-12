package com.example.backend.gamification.dto;

import java.util.List;

public record LeaderboardEntryDto(
        String id,
        String name,
        String avatar,
        int score,
        int rank,
        List<String> badges,
        int streak,
        int weeklyHours,
        String trend
) {
}

