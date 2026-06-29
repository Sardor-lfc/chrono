package com.example.backend.gamification.service;

import com.example.backend.gamification.dto.AchievementProgressDto;
import com.example.backend.gamification.dto.ChallengeProgressDto;
import com.example.backend.gamification.dto.GamificationUserStatsDto;
import com.example.backend.gamification.dto.LeaderboardEntryDto;
import com.example.backend.gamification.entity.GamificationChallenge;
import com.example.backend.gamification.entity.UserAchievementProgress;
import com.example.backend.gamification.entity.UserChallengeProgress;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import java.util.Comparator;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import org.springframework.http.HttpStatus;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class GamificationService {

    private final UserRepository userRepository;
    private final UserMetricsCalculator userMetricsCalculator;
    private final GamificationProgressService progressService;
    private final LeaderboardAssembler leaderboardAssembler;
    private final LeaderboardStreamService leaderboardStreamService;

    public GamificationService(
            UserRepository userRepository,
            UserMetricsCalculator userMetricsCalculator,
            GamificationProgressService progressService,
            LeaderboardAssembler leaderboardAssembler,
            LeaderboardStreamService leaderboardStreamService
    ) {
        this.userRepository = userRepository;
        this.userMetricsCalculator = userMetricsCalculator;
        this.progressService = progressService;
        this.leaderboardAssembler = leaderboardAssembler;
        this.leaderboardStreamService = leaderboardStreamService;
    }

    public GamificationUserStatsDto getUserStats(String email) {
        User user = resolveUser(email);
        UserMetrics metrics = userMetricsCalculator.build(user);

        List<UserAchievementProgress> achievements = progressService.refreshAchievements(user, metrics);
        List<UserChallengeProgress> challenges = progressService.refreshChallenges(user, metrics);

        int totalPoints = progressService.calculateTotalPoints(achievements, challenges);
        int level = Math.max(1, (totalPoints / 500) + 1);
        int nextLevelPoints = (level) * 500;
        int totalAchievements = (int) achievements.stream().filter(UserAchievementProgress::isUnlocked).count();
        int weeklyScore = (int) Math.round(metrics.weeklyHours() * 10);
        int productivity = calculateProductivityScore(metrics);

        int rank = computeRank(metrics.email(), totalPoints);

        return new GamificationUserStatsDto(
                totalPoints,
                level,
                nextLevelPoints,
                metrics.currentStreak(),
                metrics.longestStreak(),
                totalAchievements,
                weeklyScore,
                rank,
                productivity
        );
    }

    public List<AchievementProgressDto> getAchievementProgress(String email) {
        User user = resolveUser(email);
        UserMetrics metrics = userMetricsCalculator.build(user);

        return progressService.refreshAchievements(user, metrics).stream()
                .sorted(Comparator.comparing(progress -> progress.getAchievement().getTitle()))
                .map(progress -> new AchievementProgressDto(
                        progress.getId(),
                        progress.getAchievement().getCode(),
                        progress.getAchievement().getTitle(),
                        progress.getAchievement().getDescription(),
                        progress.getAchievement().getCategory(),
                        progress.getAchievement().getRarity().name().toLowerCase(),
                        progress.getAchievement().getIconKey(),
                        progress.getCurrentProgress(),
                        progress.getAchievement().getTargetValue(),
                        progress.isUnlocked(),
                        progress.getUnlockedAt(),
                        progress.getAchievement().getPointsReward(),
                        progress.getAchievement().isRepeatable()
                ))
                .toList();
    }

    public List<ChallengeProgressDto> getChallengeProgress(String email) {
        User user = resolveUser(email);
        UserMetrics metrics = userMetricsCalculator.build(user);

        return progressService.refreshChallenges(user, metrics).stream()
                .sorted(Comparator.comparing(progress -> progress.getChallenge().getStartDate()))
                .map(progress -> {
                    GamificationChallenge challenge = progress.getChallenge();
                    long participants = progressService.countParticipants(challenge);
                    return new ChallengeProgressDto(
                            progress.getId(),
                            challenge.getCode(),
                            challenge.getTitle(),
                            challenge.getDescription(),
                            challenge.getType().name().toLowerCase(),
                            challenge.getDifficulty().name().toLowerCase(),
                            progress.getCurrentProgress(),
                            challenge.getTargetValue(),
                            progress.isCompleted(),
                            progress.getCompletedAt(),
                            challenge.getRewardPoints(),
                            challenge.getStartDate(),
                            challenge.getEndDate(),
                            challenge.isActive(),
                            participants,
                            challenge.getIconKey()
                    );
                })
                .toList();
    }

    public List<LeaderboardEntryDto> getLeaderboard() {
        return leaderboardAssembler.buildRankedEntries().stream()
                .map(leaderboardAssembler::toDto)
                .toList();
    }

    public void handleTimesheetUpdated(String email) {
        Optional.ofNullable(email)
                .flatMap(userRepository::findByEmail)
                .ifPresent(user -> {
                    UserMetrics metrics = userMetricsCalculator.build(user);
                    progressService.recalculate(user, metrics);
                    if (leaderboardStreamService.hasSubscribers()) {
                        leaderboardStreamService.broadcast(getLeaderboard());
                    }
                });
    }

    @Scheduled(fixedRateString = "${gamification.leaderboard.refresh-interval-ms:15000}")
    public void refreshLeaderboardStream() {
        if (leaderboardStreamService.hasSubscribers()) {
            leaderboardStreamService.broadcast(getLeaderboard());
        }
    }

    private int computeRank(String email, int totalPoints) {
        List<LeaderboardAssembler.RankedEntry> entries = leaderboardAssembler.buildRankedEntries();
        return entries.stream()
                .filter(entry -> Objects.equals(entry.email(), email))
                .map(LeaderboardAssembler.RankedEntry::rank)
                .findFirst()
                .orElseGet(() -> {
                    // user isn't on the board, so figure out where they'd land by score
                    long higherScores = entries.stream().filter(entry -> entry.score() > totalPoints).count();
                    return (int) higherScores + 1;
                });
    }

    private int calculateProductivityScore(UserMetrics metrics) {
        if (metrics.totalTimesheets() == 0) {
            return Math.min(100, (int) Math.round(metrics.weeklyHours() * 2.5));
        }

        double approvalRate = metrics.approvedTimesheets() / (double) metrics.totalTimesheets();
        double normalizedHours = Math.min(1.0, metrics.weeklyHours() / 40.0);
        return (int) Math.round((approvalRate * 0.6 + normalizedHours * 0.4) * 100);
    }

    private User resolveUser(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found for email " + email
                ));
    }
}
