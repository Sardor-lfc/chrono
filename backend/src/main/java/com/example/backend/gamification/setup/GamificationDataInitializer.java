package com.example.backend.gamification.setup;

import com.example.backend.gamification.entity.AchievementRarity;
import com.example.backend.gamification.entity.AchievementType;
import com.example.backend.gamification.entity.ChallengeDifficulty;
import com.example.backend.gamification.entity.ChallengeType;
import com.example.backend.gamification.entity.GamificationAchievement;
import com.example.backend.gamification.entity.GamificationChallenge;
import com.example.backend.gamification.repository.GamificationAchievementRepository;
import com.example.backend.gamification.repository.GamificationChallengeRepository;
import java.time.Clock;
import java.time.OffsetDateTime;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

@Component
public class GamificationDataInitializer implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(GamificationDataInitializer.class);

    private final GamificationAchievementRepository achievementRepository;
    private final GamificationChallengeRepository challengeRepository;
    private final Clock clock;

    public GamificationDataInitializer(
            GamificationAchievementRepository achievementRepository,
            GamificationChallengeRepository challengeRepository,
            Clock clock
    ) {
        this.achievementRepository = achievementRepository;
        this.challengeRepository = challengeRepository;
        this.clock = clock;
    }

    @Override
    @Transactional
    public void run(String... args) {
        try {
            seedAchievements();
            seedChallenges();
            logger.info("Gamification data initialized successfully");
        } catch (Exception e) {
            // Don't fail startup if seeding fails - tables might not exist yet
            logger.warn("Failed to initialize gamification data: {}. This is OK on first run.", e.getMessage());
        }
    }

    private void seedAchievements() {
        if (achievementRepository.count() > 0) {
            return;
        }

        achievementRepository.saveAll(List.of(
                new GamificationAchievement(
                        "early-bird",
                        "Early Bird",
                        "Log activity for 7 consecutive days.",
                        AchievementType.CONSECUTIVE_DAYS,
                        AchievementRarity.COMMON,
                        "consistency",
                        "coffee",
                        7,
                        100,
                        false
                ),
                new GamificationAchievement(
                        "focus-master",
                        "Focus Master",
                        "Log at least 25 hours of work this week.",
                        AchievementType.WEEKLY_HOURS,
                        AchievementRarity.RARE,
                        "productivity",
                        "target",
                        25,
                        250,
                        true
                ),
                new GamificationAchievement(
                        "team-player",
                        "Team Player",
                        "Get 10 timesheets approved.",
                        AchievementType.APPROVED_PROJECTS,
                        AchievementRarity.EPIC,
                        "collaboration",
                        "users",
                        10,
                        500,
                        false
                ),
                new GamificationAchievement(
                        "milestone-crusher",
                        "Milestone Crusher",
                        "Complete 100 logged tasks.",
                        AchievementType.TASKS_COMPLETED,
                        AchievementRarity.LEGENDARY,
                        "milestone",
                        "trophy",
                        100,
                        1000,
                        false
                ),
                new GamificationAchievement(
                        "night-owl",
                        "Night Owl",
                        "Accumulate 200 total hours.",
                        AchievementType.TOTAL_HOURS_LOGGED,
                        AchievementRarity.COMMON,
                        "consistency",
                        "moon-star",
                        200,
                        75,
                        true
                ),
                new GamificationAchievement(
                        "speed-demon",
                        "Speed Demon",
                        "Complete 50 logged tasks.",
                        AchievementType.TASKS_COMPLETED,
                        AchievementRarity.RARE,
                        "productivity",
                        "zap",
                        50,
                        300,
                        true
                )
        ));
    }

    private void seedChallenges() {
        if (challengeRepository.count() > 0) {
            return;
        }

        OffsetDateTime now = OffsetDateTime.now(clock);

        challengeRepository.saveAll(List.of(
                new GamificationChallenge(
                        "daily-logger",
                        "Daily Logger",
                        "Log at least 4 hours of work today.",
                        ChallengeType.DAILY,
                        ChallengeDifficulty.EASY,
                        4,
                        75,
                        now.withHour(0).withMinute(0),
                        now.withHour(23).withMinute(59),
                        true,
                        "sun"
                ),
                new GamificationChallenge(
                        "weekly-collaborator",
                        "Weekly Collaborator",
                        "Complete 10 task entries this week.",
                        ChallengeType.WEEKLY,
                        ChallengeDifficulty.MEDIUM,
                        10,
                        200,
                        now.minusDays(now.getDayOfWeek().getValue() - 1).withHour(0).withMinute(0),
                        now.plusDays(7 - now.getDayOfWeek().getValue()).withHour(23).withMinute(59),
                        true,
                        "users"
                ),
                new GamificationChallenge(
                        "monthly-marathon",
                        "Monthly Marathon",
                        "Log 120 hours of work this month.",
                        ChallengeType.MONTHLY,
                        ChallengeDifficulty.HARD,
                        120,
                        500,
                        now.withDayOfMonth(1).withHour(0).withMinute(0),
                        now.withDayOfMonth(now.toLocalDate().lengthOfMonth()).withHour(23).withMinute(59),
                        true,
                        "flame"
                )
        ));
    }
}

