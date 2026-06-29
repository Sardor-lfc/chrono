package com.example.backend.gamification.service;

import com.example.backend.gamification.entity.GamificationAchievement;
import com.example.backend.gamification.entity.GamificationChallenge;
import com.example.backend.gamification.entity.UserAchievementProgress;
import com.example.backend.gamification.entity.UserChallengeProgress;
import com.example.backend.gamification.repository.GamificationAchievementRepository;
import com.example.backend.gamification.repository.GamificationChallengeRepository;
import com.example.backend.gamification.repository.UserAchievementProgressRepository;
import com.example.backend.gamification.repository.UserChallengeProgressRepository;
import com.example.demo.model.User;
import java.time.Clock;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import org.springframework.stereotype.Service;

/**
 * Keeps a user's achievement and challenge progress in sync with their latest metrics.
 * Recalculation only writes rows that actually changed to avoid pointless saves.
 */
@Service
public class GamificationProgressService {

    private final GamificationAchievementRepository achievementRepository;
    private final UserAchievementProgressRepository userAchievementProgressRepository;
    private final GamificationChallengeRepository challengeRepository;
    private final UserChallengeProgressRepository userChallengeProgressRepository;
    private final Clock clock;

    public GamificationProgressService(
            GamificationAchievementRepository achievementRepository,
            UserAchievementProgressRepository userAchievementProgressRepository,
            GamificationChallengeRepository challengeRepository,
            UserChallengeProgressRepository userChallengeProgressRepository,
            Clock clock
    ) {
        this.achievementRepository = achievementRepository;
        this.userAchievementProgressRepository = userAchievementProgressRepository;
        this.challengeRepository = challengeRepository;
        this.userChallengeProgressRepository = userChallengeProgressRepository;
        this.clock = clock;
    }

    public void recalculate(User user, UserMetrics metrics) {
        recalculateAchievements(user, metrics);
        recalculateChallenges(user, metrics);
    }

    public List<UserAchievementProgress> refreshAchievements(User user, UserMetrics metrics) {
        recalculateAchievements(user, metrics);
        return userAchievementProgressRepository.findByUser(user);
    }

    public List<UserChallengeProgress> refreshChallenges(User user, UserMetrics metrics) {
        recalculateChallenges(user, metrics);
        return userChallengeProgressRepository.findByUser(user);
    }

    public long countParticipants(GamificationChallenge challenge) {
        return userChallengeProgressRepository.countByChallenge(challenge);
    }

    public int calculateTotalPoints(List<UserAchievementProgress> achievements, List<UserChallengeProgress> challenges) {
        int achievementPoints = achievements.stream()
                .filter(UserAchievementProgress::isUnlocked)
                .mapToInt(progress -> progress.getAchievement().getPointsReward())
                .sum();

        int challengePoints = challenges.stream()
                .filter(UserChallengeProgress::isCompleted)
                .mapToInt(progress -> progress.getChallenge().getRewardPoints())
                .sum();

        return achievementPoints + challengePoints;
    }

    private void recalculateAchievements(User user, UserMetrics metrics) {
        List<GamificationAchievement> achievements = achievementRepository.findAll();
        OffsetDateTime now = OffsetDateTime.now(clock);
        List<UserAchievementProgress> dirty = new ArrayList<>();

        for (GamificationAchievement achievement : achievements) {
            UserAchievementProgress progress = userAchievementProgressRepository
                    .findByUserAndAchievement(user, achievement)
                    .orElseGet(() -> new UserAchievementProgress(user, achievement));

            int computedProgress = switch (achievement.getType()) {
                case TOTAL_HOURS_LOGGED -> (int) Math.round(metrics.totalHours());
                case WEEKLY_HOURS -> (int) Math.round(metrics.weeklyHours());
                case CONSECUTIVE_DAYS -> metrics.longestStreak();
                case APPROVED_PROJECTS -> metrics.approvedTimesheets();
                case TASKS_COMPLETED -> metrics.totalEntries();
            };

            boolean unlockedPreviously = progress.isUnlocked();
            boolean unlockedNow = computedProgress >= achievement.getTargetValue();

            boolean progressChanged = !Objects.equals(progress.getCurrentProgress(), computedProgress)
                    || unlockedPreviously != unlockedNow;

            if (progressChanged || progress.getId() == null) {
                progress.setCurrentProgress(computedProgress);
                progress.setUnlocked(unlockedNow);
                if (unlockedNow && !unlockedPreviously) {
                    progress.setUnlockedAt(now);
                } else if (!unlockedNow) {
                    progress.setUnlockedAt(null);
                }
                progress.markUpdated();
                dirty.add(progress);
            }
        }

        if (!dirty.isEmpty()) {
            userAchievementProgressRepository.saveAll(dirty);
        }
    }

    private void recalculateChallenges(User user, UserMetrics metrics) {
        List<GamificationChallenge> challenges = challengeRepository.findByActiveTrue();
        OffsetDateTime now = OffsetDateTime.now(clock);
        List<UserChallengeProgress> dirty = new ArrayList<>();

        for (GamificationChallenge challenge : challenges) {
            UserChallengeProgress progress = userChallengeProgressRepository
                    .findByUserAndChallenge(user, challenge)
                    .orElseGet(() -> new UserChallengeProgress(user, challenge));

            int computedProgress = switch (challenge.getType()) {
                case DAILY -> (int) Math.round(metrics.todayHours());
                case WEEKLY -> metrics.entriesLastSevenDays();
                case MONTHLY -> (int) Math.round(metrics.hoursLastThirtyDays());
            };

            boolean completedPreviously = progress.isCompleted();
            boolean completedNow = computedProgress >= challenge.getTargetValue() && challenge.getEndDate().isAfter(now);

            boolean progressChanged = !Objects.equals(progress.getCurrentProgress(), computedProgress)
                    || completedPreviously != completedNow;

            if (progressChanged || progress.getId() == null) {
                progress.setCurrentProgress(computedProgress);
                progress.setCompleted(completedNow);
                if (completedNow && !completedPreviously) {
                    progress.setCompletedAt(now);
                } else if (!completedNow) {
                    progress.setCompletedAt(null);
                }
                progress.markUpdated();
                dirty.add(progress);
            }
        }

        if (!dirty.isEmpty()) {
            userChallengeProgressRepository.saveAll(dirty);
        }
    }
}
