package com.example.backend.wellness;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.backend.ActivityEntry;
import com.example.backend.ActivityEntryRepository;
import com.example.backend.TeamMember;
import com.example.backend.TeamMemberRepository;
import com.example.backend.exception.BadRequestException;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.time.TimeMath;
import com.example.backend.time.UserZone;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;

import java.time.LocalDate;
import java.time.format.DateTimeParseException;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Objects;

// builds the wellness board for whoever is signed in. one card for them off their own tracked
// time, plus a card per teammate off the hours logged against that teammate.
@Service
public class WellnessService {

    private final TeamMemberRepository members;
    private final TeamMemberWorkLogRepository workLogs;
    private final ActivityEntryRepository activities;
    private final UserRepository users;
    private final WellnessScorer scorer;
    private final UserZone zones;

    // the trend needs a week of history behind its oldest point, so we read back further than
    // the 14 days the chart actualy shows
    private static final int LOOKBACK_DAYS = WellnessScorer.TREND_DAYS + WellnessScorer.SCORE_WINDOW_DAYS - 1;
    private static final int LOG_HISTORY_DAYS = 30;

    public WellnessService(TeamMemberRepository members,
                           TeamMemberWorkLogRepository workLogs,
                           ActivityEntryRepository activities,
                           UserRepository users,
                           WellnessScorer scorer,
                           UserZone zones) {
        this.members = members;
        this.workLogs = workLogs;
        this.activities = activities;
        this.users = users;
        this.scorer = scorer;
        this.zones = zones;
    }

    @Transactional(readOnly = true)
    public WellnessDTOs.TeamBoard board(String userEmail) {
        LocalDate today = zones.today(userEmail);
        LocalDate from = today.minusDays(LOOKBACK_DAYS - 1L);

        List<WellnessDTOs.MemberWellness> cards = new ArrayList<>();
        cards.add(selfCard(userEmail, from, today));

        Map<Long, List<WorkSample>> logsByMember = new HashMap<>();
        for (TeamMemberWorkLog log : workLogs.findByOwnerEmailAndWorkDateBetween(userEmail, from, today)) {
            WorkSample sample = sampleOf(log);
            if (sample != null) {
                logsByMember.computeIfAbsent(log.getTeamMemberId(), k -> new ArrayList<>()).add(sample);
            }
        }

        for (TeamMember member : members.findByOwnerEmail(userEmail)) {
            List<WorkSample> samples = logsByMember.getOrDefault(member.getId(), List.of());
            cards.add(card(
                    String.valueOf(member.getId()),
                    member.getFirstName(),
                    member.getEmail(),
                    member.getAvatar(),
                    member.getTeamOfWork(),
                    false,
                    samples,
                    today));
        }

        return new WellnessDTOs.TeamBoard(cards, stats(cards), today.toString());
    }

    @Transactional(readOnly = true)
    public List<WellnessDTOs.WorkLogView> logsFor(String userEmail, Long memberId, String fromRaw, String toRaw) {
        requireMember(userEmail, memberId);

        LocalDate to = parseDate(toRaw, zones.today(userEmail));
        LocalDate from = parseDate(fromRaw, to.minusDays(LOG_HISTORY_DAYS - 1L));

        return workLogs
                .findByTeamMemberIdAndOwnerEmailAndWorkDateBetweenOrderByWorkDateDescStartTimeAsc(
                        memberId, userEmail, from, to)
                .stream()
                .map(WellnessDTOs.WorkLogView::of)
                .toList();
    }

    @Transactional
    public WellnessDTOs.WorkLogView addLog(String userEmail, Long memberId, WellnessDTOs.WorkLogRequest request) {
        requireMember(userEmail, memberId);

        LocalDate date = parseDate(request.getWorkDate(), zones.today(userEmail));
        if (date.isAfter(zones.today(userEmail))) {
            throw new BadRequestException("workDate", "Cannot log hours in the future");
        }
        if (TimeMath.minutesBetween(request.getStartTime(), request.getEndTime()) <= 0) {
            throw new BadRequestException("endTime", "End time has to be after the start time");
        }

        TeamMemberWorkLog log = new TeamMemberWorkLog();
        log.setTeamMemberId(memberId);
        log.setOwnerEmail(userEmail);
        log.setWorkDate(date);
        log.setStartTime(request.getStartTime());
        log.setEndTime(request.getEndTime());
        log.setProjectName(blankToNull(request.getProjectName()));
        log.setNote(blankToNull(request.getNote()));

        TeamMemberWorkLog saved = workLogs.save(log);
        refreshMemberSnapshot(userEmail, memberId);
        return WellnessDTOs.WorkLogView.of(saved);
    }

    @Transactional
    public void deleteLog(String userEmail, Long memberId, Long logId) {
        TeamMemberWorkLog log = workLogs.findByIdAndOwnerEmail(logId, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("WorkLog", "id", logId));

        if (!Objects.equals(log.getTeamMemberId(), memberId)) {
            throw new ResourceNotFoundException("WorkLog", "id", logId);
        }

        workLogs.delete(log);
        refreshMemberSnapshot(userEmail, memberId);
    }

    @Transactional
    public void deleteLogsForMember(String userEmail, Long memberId) {
        workLogs.deleteForMember(memberId, userEmail);
    }

    private WellnessDTOs.MemberWellness selfCard(String userEmail, LocalDate from, LocalDate to) {
        List<WorkSample> samples = activities
                .findByUserEmailAndEntryDateBetweenOrderByEntryDateAsc(userEmail, from, to).stream()
                .map(this::sampleOf)
                .filter(Objects::nonNull)
                .toList();

        User user = users.findByEmail(userEmail).orElse(null);
        String name = user != null && user.getName() != null && !user.getName().isBlank()
                ? user.getName()
                : userEmail;
        String department = user != null && user.getJobTitle() != null && !user.getJobTitle().isBlank()
                ? user.getJobTitle()
                : "You";

        return card("self", name, userEmail, user == null ? null : user.getPhotoId(),
                department, true, samples, to);
    }

    private WellnessDTOs.MemberWellness card(String id, String name, String email, String avatar,
                                            String department, boolean self,
                                            List<WorkSample> samples, LocalDate today) {

        WellnessScorer.Metrics current = scorer.measure(
                samples, today.minusDays(WellnessScorer.SCORE_WINDOW_DAYS - 1L), today);

        int score = scorer.score(current);
        int previous = scorer.scoreForWeekEnding(samples, today.minusDays(WellnessScorer.SCORE_WINDOW_DAYS));

        return new WellnessDTOs.MemberWellness(
                id,
                name,
                email,
                avatar,
                department == null || department.isBlank() ? "Unassigned" : department,
                self,
                score,
                previous,
                scorer.riskLevel(score),
                current.totalHours(),
                current.daysWorked(),
                scorer.factors(current),
                scorer.trend(samples, today),
                scorer.recommendations(current),
                scorer.alerts(current, today),
                today.toString());
    }

    private WellnessDTOs.TeamStats stats(List<WellnessDTOs.MemberWellness> cards) {
        // members with nothing logged sit on the neutral score. averagng that in would make a
        // team look healthier the less it tracks, which is backwards
        List<WellnessDTOs.MemberWellness> scored = cards.stream()
                .filter(c -> c.loggedDays() > 0)
                .toList();

        int average = scored.isEmpty() ? 0
                : (int) Math.round(scored.stream().mapToInt(WellnessDTOs.MemberWellness::wellnessScore).average().orElse(0));
        int previousAverage = scored.isEmpty() ? 0
                : (int) Math.round(scored.stream().mapToInt(WellnessDTOs.MemberWellness::previousScore).average().orElse(0));

        int critical = (int) scored.stream().filter(c -> c.riskLevel().equals("critical")).count();
        int atRisk = (int) scored.stream()
                .filter(c -> c.riskLevel().equals("critical") || c.riskLevel().equals("high"))
                .count();
        int healthy = (int) scored.stream().filter(c -> c.riskLevel().equals("low")).count();

        Map<String, Integer> breaches = new LinkedHashMap<>();
        for (WellnessDTOs.MemberWellness card : scored) {
            for (WellnessDTOs.Factor factor : card.riskFactors()) {
                if (factor.impact().equals("negative")) {
                    breaches.merge(factor.name(), 1, Integer::sum);
                }
            }
        }

        List<WellnessDTOs.RiskFactorCount> top = breaches.entrySet().stream()
                .map(e -> new WellnessDTOs.RiskFactorCount(e.getKey(), e.getValue()))
                .sorted(Comparator.comparingInt(WellnessDTOs.RiskFactorCount::count).reversed())
                .limit(4)
                .toList();

        return new WellnessDTOs.TeamStats(
                average,
                atRisk,
                critical,
                healthy,
                cards.size(),
                average - previousAverage,
                cards.size() - scored.size(),
                top);
    }

    // TeamDashboard reads these two fields off the member so keep them in step with the logs,
    // instead of leavng whatever somebody typed in by hand months ago
    private void refreshMemberSnapshot(String userEmail, Long memberId) {
        LocalDate today = zones.today(userEmail);
        List<TeamMemberWorkLog> recent = workLogs
                .findByTeamMemberIdAndOwnerEmailAndWorkDateBetweenOrderByWorkDateDescStartTimeAsc(
                        memberId, userEmail, today.minusDays(WellnessScorer.SCORE_WINDOW_DAYS - 1L), today);

        double hoursToday = recent.stream()
                .filter(l -> l.getWorkDate().equals(today))
                .mapToDouble(l -> TimeMath.hoursBetween(l.getStartTime(), l.getEndTime()))
                .sum();

        double weekHours = recent.stream()
                .mapToDouble(l -> TimeMath.hoursBetween(l.getStartTime(), l.getEndTime()))
                .sum();

        members.findByIdAndOwnerEmail(memberId, userEmail).ifPresent(member -> {
            member.setHoursToday(TimeMath.roundHours(hoursToday));
            member.setWorkload((int) Math.min(100, Math.round(weekHours / 40.0 * 100)));
            if (!recent.isEmpty()) {
                member.setLastSeen(recent.get(0).getWorkDate().atStartOfDay());
            }
            members.save(member);
        });
    }

    private TeamMember requireMember(String userEmail, Long memberId) {
        return members.findByIdAndOwnerEmail(memberId, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("TeamMember", "id", memberId));
    }

    private WorkSample sampleOf(TeamMemberWorkLog log) {
        return WorkSample.of(log.getWorkDate(), log.getStartTime(), log.getEndTime(), log.getProjectName());
    }

    private WorkSample sampleOf(ActivityEntry entry) {
        String project = entry.getProjectName() != null ? entry.getProjectName() : entry.getCategory();
        return WorkSample.of(entry.getEntryDate(), entry.getStartTime(), entry.getEndTime(), project);
    }

    private LocalDate parseDate(String raw, LocalDate fallback) {
        if (raw == null || raw.isBlank()) return fallback;
        try {
            return LocalDate.parse(raw.trim());
        } catch (DateTimeParseException err) {
            throw new BadRequestException("workDate", "Expected a date like 2026-08-20");
        }
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
