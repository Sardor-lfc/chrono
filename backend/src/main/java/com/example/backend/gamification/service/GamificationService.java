package com.example.backend.gamification.service;

import com.example.backend.TeamMember;
import com.example.backend.TeamMemberRepository;
import com.example.backend.Timesheet;
import com.example.backend.TimesheetEntry;
import com.example.backend.TimesheetEntryRepository;
import com.example.backend.TimesheetRepository;
import com.example.backend.gamification.dto.AchievementProgressDto;
import com.example.backend.gamification.dto.ChallengeProgressDto;
import com.example.backend.gamification.dto.GamificationUserStatsDto;
import com.example.backend.gamification.dto.LeaderboardEntryDto;
import com.example.backend.gamification.entity.AchievementRarity;
import com.example.backend.gamification.entity.AchievementType;
import com.example.backend.gamification.entity.GamificationAchievement;
import com.example.backend.gamification.entity.GamificationChallenge;
import com.example.backend.gamification.entity.UserAchievementProgress;
import com.example.backend.gamification.entity.UserChallengeProgress;
import com.example.backend.gamification.repository.GamificationAchievementRepository;
import com.example.backend.gamification.repository.GamificationChallengeRepository;
import com.example.backend.gamification.repository.UserAchievementProgressRepository;
import com.example.backend.gamification.repository.UserChallengeProgressRepository;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import java.time.Clock;
import java.time.LocalDate;
import java.time.OffsetDateTime;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.DoubleSummaryStatistics;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import java.util.stream.Collectors;
import org.springframework.http.HttpStatus;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class GamificationService {

    private final UserRepository userRepository;
    private final TimesheetRepository timesheetRepository;
    private final TimesheetEntryRepository timesheetEntryRepository;
    private final TeamMemberRepository teamMemberRepository;
    private final GamificationAchievementRepository achievementRepository;
    private final UserAchievementProgressRepository userAchievementProgressRepository;
    private final GamificationChallengeRepository challengeRepository;
    private final UserChallengeProgressRepository userChallengeProgressRepository;
    private final LeaderboardStreamService leaderboardStreamService;
    private final Clock clock;

    public GamificationService(
            UserRepository userRepository,
            TimesheetRepository timesheetRepository,
            TimesheetEntryRepository timesheetEntryRepository,
            TeamMemberRepository teamMemberRepository,
            GamificationAchievementRepository achievementRepository,
            UserAchievementProgressRepository userAchievementProgressRepository,
            GamificationChallengeRepository challengeRepository,
            UserChallengeProgressRepository userChallengeProgressRepository,
            LeaderboardStreamService leaderboardStreamService,
            Clock clock
    ) {
        this.userRepository = userRepository;
        this.timesheetRepository = timesheetRepository;
        this.timesheetEntryRepository = timesheetEntryRepository;
        this.teamMemberRepository = teamMemberRepository;
        this.achievementRepository = achievementRepository;
        this.userAchievementProgressRepository = userAchievementProgressRepository;
        this.challengeRepository = challengeRepository;
        this.userChallengeProgressRepository = userChallengeProgressRepository;
        this.leaderboardStreamService = leaderboardStreamService;
        this.clock = clock;
    }

    public GamificationUserStatsDto getUserStats(String email) {
        User user = resolveUser(email);
        UserMetrics metrics = buildUserMetrics(user);

        recalculateAchievements(user, metrics);
        recalculateChallenges(user, metrics);

        List<UserAchievementProgress> achievements = userAchievementProgressRepository.findByUser(user);
        List<UserChallengeProgress> challenges = userChallengeProgressRepository.findByUser(user);

        int totalPoints = calculateTotalPoints(achievements, challenges);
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
        UserMetrics metrics = buildUserMetrics(user);
        recalculateAchievements(user, metrics);

        return userAchievementProgressRepository.findByUser(user).stream()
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
        UserMetrics metrics = buildUserMetrics(user);
        recalculateChallenges(user, metrics);

        return userChallengeProgressRepository.findByUser(user).stream()
                .sorted(Comparator.comparing(progress -> progress.getChallenge().getStartDate()))
                .map(progress -> {
                    GamificationChallenge challenge = progress.getChallenge();
                    long participants = userChallengeProgressRepository.countByChallenge(challenge);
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
        List<InternalLeaderboardEntry> entries = computeLeaderboardEntries();

        return entries.stream()
                .sorted(Comparator.comparingInt(InternalLeaderboardEntry::score).reversed())
                .map(entry -> new LeaderboardEntryDto(
                        entry.id(),
                        entry.name(),
                        entry.avatar(),
                        entry.score(),
                        entry.rank(),
                        entry.badges(),
                        entry.streak(),
                        entry.weeklyHours(),
                        entry.trend()
                ))
                .toList();
    }

    public void handleTimesheetUpdated(String email) {
        Optional.ofNullable(email)
                .flatMap(userRepository::findByEmail)
                .ifPresent(user -> {
                    UserMetrics metrics = buildUserMetrics(user);
                    recalculateAchievements(user, metrics);
                    recalculateChallenges(user, metrics);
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
        List<InternalLeaderboardEntry> entries = computeLeaderboardEntries();
        return entries.stream()
                .filter(entry -> Objects.equals(entry.email(), email))
                .map(InternalLeaderboardEntry::rank)
                .findFirst()
                .orElseGet(() -> {
                    // If user is not part of leaderboard, compute their position in virtual list
                    long higherScores = entries.stream().filter(entry -> entry.score() > totalPoints).count();
                    return (int) higherScores + 1;
                });
    }

    private List<InternalLeaderboardEntry> computeLeaderboardEntries() {
        List<TeamMember> members = teamMemberRepository.findAll();
        List<InternalLeaderboardEntry> entries = new ArrayList<>();

        for (TeamMember member : members) {
            String email = member.getEmail();
            int defaultWeeklyHours = member.getHoursToday() != null ? (int) Math.round(member.getHoursToday() * 5) : 0;

            Optional<User> maybeUser = userRepository.findByEmail(email);

            UserMetrics metrics = maybeUser
                    .map(this::buildUserMetrics)
                    .orElseGet(() -> UserMetrics.anonymous(email, defaultWeeklyHours));

            List<UserAchievementProgress> achievementProgresses = maybeUser
                    .map(user -> {
                        recalculateAchievements(user, metrics);
                        return userAchievementProgressRepository.findByUser(user);
                    })
                    .orElseGet(List::of);

            List<UserChallengeProgress> challengeProgresses = maybeUser
                    .map(user -> {
                        recalculateChallenges(user, metrics);
                        return userChallengeProgressRepository.findByUser(user);
                    })
                    .orElseGet(List::of);

            int totalPoints = !achievementProgresses.isEmpty() || !challengeProgresses.isEmpty()
                    ? calculateTotalPoints(achievementProgresses, challengeProgresses)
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

            entries.add(new InternalLeaderboardEntry(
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

        entries.sort(Comparator.comparingInt(InternalLeaderboardEntry::score).reversed());
        for (int i = 0; i < entries.size(); i++) {
            entries.set(i, entries.get(i).withRank(i + 1));
        }
        return entries;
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

    private int calculateTotalPoints(List<UserAchievementProgress> achievements, List<UserChallengeProgress> challenges) {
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

    private UserMetrics buildUserMetrics(User user) {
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
                .filter(timesheet -> "approved".equalsIgnoreCase(timesheet.getStatus()))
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
        int current = 0;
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

        LocalDate cursor = today;
        while (activityByDate.containsKey(cursor)) {
            current++;
            cursor = cursor.minusDays(1);
        }

        return new StreakData(current, longest);
    }

    private record UserMetrics(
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

    private record StreakData(int currentStreak, int longestStreak) {
    }

    private record InternalLeaderboardEntry(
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
        InternalLeaderboardEntry withRank(int rank) {
            return new InternalLeaderboardEntry(id, name, avatar, score, rank, badges, streak, weeklyHours, trend, email);
        }
    }
}

