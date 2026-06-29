package com.example.backend.gamification.service;

import com.example.backend.TeamMember;
import com.example.backend.TeamMemberRepository;
import com.example.backend.gamification.dto.LeaderboardEntryDto;
import com.example.backend.gamification.entity.UserAchievementProgress;
import com.example.backend.gamification.entity.UserChallengeProgress;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

/**
 * Builds the ranked leaderboard from team members. Members that have a real user account
 * use their actual achievement/challenge points; the rest fall back to a synthetic score
 * derived from their metrics so the board is never empty.
 */
@Service
public class LeaderboardAssembler {

    private final TeamMemberRepository teamMemberRepository;
    private final UserRepository userRepository;
    private final UserMetricsCalculator userMetricsCalculator;
    private final GamificationProgressService progressService;

    public LeaderboardAssembler(
            TeamMemberRepository teamMemberRepository,
            UserRepository userRepository,
            UserMetricsCalculator userMetricsCalculator,
            GamificationProgressService progressService
    ) {
        this.teamMemberRepository = teamMemberRepository;
        this.userRepository = userRepository;
        this.userMetricsCalculator = userMetricsCalculator;
        this.progressService = progressService;
    }

    public List<RankedEntry> buildRankedEntries() {
        List<TeamMember> members = teamMemberRepository.findAll();
        List<RankedEntry> entries = new ArrayList<>();

        for (TeamMember member : members) {
            String email = member.getEmail();
            int defaultWeeklyHours = member.getHoursToday() != null ? (int) Math.round(member.getHoursToday() * 5) : 0;

            Optional<User> maybeUser = userRepository.findByEmail(email);

            UserMetrics metrics = maybeUser
                    .map(userMetricsCalculator::build)
                    .orElseGet(() -> UserMetrics.anonymous(email, defaultWeeklyHours));

            List<UserAchievementProgress> achievementProgresses = maybeUser
                    .map(user -> progressService.refreshAchievements(user, metrics))
                    .orElseGet(List::of);

            List<UserChallengeProgress> challengeProgresses = maybeUser
                    .map(user -> progressService.refreshChallenges(user, metrics))
                    .orElseGet(List::of);

            int totalPoints = !achievementProgresses.isEmpty() || !challengeProgresses.isEmpty()
                    ? progressService.calculateTotalPoints(achievementProgresses, challengeProgresses)
                    : calculateSyntheticPoints(metrics);

            List<String> badges = achievementProgresses.stream()
                    .filter(UserAchievementProgress::isUnlocked)
                    .map(progress -> progress.getAchievement().getCode())
                    .limit(5)
                    .toList();

            if (badges.isEmpty()) {
                badges = List.of("team-player");
            }

            int weeklyHours = (int) Math.round(metrics.weeklyHours());
            int streak = metrics.currentStreak();
            String trend = deriveTrend(member, metrics);

            String avatar = member.getAvatar() != null ? member.getAvatar() : "/api/placeholder/40/40";
            String displayName = Optional.ofNullable(member.getFirstName()).orElse("Team Member");

            entries.add(new RankedEntry(
                    String.valueOf(member.getId()),
                    displayName,
                    avatar,
                    totalPoints,
                    0,
                    badges,
                    streak,
                    weeklyHours,
                    trend,
                    email
            ));
        }

        entries.sort(Comparator.comparingInt(RankedEntry::score).reversed());
        for (int i = 0; i < entries.size(); i++) {
            entries.set(i, entries.get(i).withRank(i + 1));
        }
        return entries;
    }

    public LeaderboardEntryDto toDto(RankedEntry entry) {
        return new LeaderboardEntryDto(
                entry.id(),
                entry.name(),
                entry.avatar(),
                entry.score(),
                entry.rank(),
                entry.badges(),
                entry.streak(),
                entry.weeklyHours(),
                entry.trend()
        );
    }

    private String deriveTrend(TeamMember member, UserMetrics metrics) {
        double weeklyHours = metrics.weeklyHours();
        if (weeklyHours >= 40) {
            return "up";
        }
        if (member.getWorkload() != null && member.getWorkload() <= 30) {
            return "down";
        }
        return "stable";
    }

    private int calculateSyntheticPoints(UserMetrics metrics) {
        return (int) Math.round(metrics.weeklyHours() * 15 + metrics.currentStreak() * 25 + metrics.totalEntries() * 5);
    }

    public record RankedEntry(
            String id,
            String name,
            String avatar,
            int score,
            int rank,
            List<String> badges,
            int streak,
            int weeklyHours,
            String trend,
            String email
    ) {
        RankedEntry withRank(int rank) {
            return new RankedEntry(id, name, avatar, score, rank, badges, streak, weeklyHours, trend, email);
        }
    }
}
