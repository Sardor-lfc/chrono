package com.example.backend.wellness;

import org.springframework.stereotype.Component;

import com.example.backend.time.TimeMath;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.TreeMap;
import java.util.stream.Collectors;

// turns worked time into a burnout score. its all from logged hours, so somebody with no logs
// gets a neutral score not a perfect one. we dont know they are fine, we just have nothng on them.
@Component
public class WellnessScorer {

    // headline score covers one week so it lines up with the last point on the 14 day trend
    public static final int SCORE_WINDOW_DAYS = 7;
    public static final int TREND_DAYS = 14;

    private static final double STANDARD_DAY_HOURS = 8;
    private static final double OVERTIME_LIMIT = 5;
    private static final int WEEKEND_LIMIT = 0;
    private static final int LATE_NIGHT_MINUTE = 21 * 60;
    private static final int LATE_NIGHT_LIMIT = 3;
    private static final double LONG_DAY_HOURS = 6;
    private static final int BREAK_MINUTES = 30;
    private static final int NO_BREAK_LIMIT = 1;
    private static final int PROJECT_LIMIT = 4;
    private static final int RECOVERY_MINIMUM = 2;

    private static final int NEUTRAL_SCORE = 75;

    public record Metrics(
            double totalHours,
            double overtimeHours,
            int weekendDays,
            int lateNightSessions,
            int daysWithoutBreak,
            int activeProjects,
            int recoveryDays,
            int daysWorked,
            LocalDate lastWorkedDay) {

        public boolean isEmpty() {
            return daysWorked == 0;
        }
    }

    public Metrics measure(List<WorkSample> samples, LocalDate from, LocalDate to) {
        List<WorkSample> window = samples.stream()
                .filter(s -> !s.date().isBefore(from) && !s.date().isAfter(to))
                .toList();

        TreeMap<LocalDate, List<WorkSample>> byDay = window.stream()
                .collect(Collectors.groupingBy(WorkSample::date, TreeMap::new, Collectors.toList()));

        double totalHours = 0;
        double overtime = 0;
        int weekendDays = 0;
        int withoutBreak = 0;

        for (Map.Entry<LocalDate, List<WorkSample>> day : byDay.entrySet()) {
            double hours = day.getValue().stream().mapToDouble(WorkSample::hours).sum();
            totalHours += hours;
            overtime += Math.max(0, hours - STANDARD_DAY_HOURS);

            if (isWeekend(day.getKey())) weekendDays++;
            if (hours > LONG_DAY_HOURS && !hadBreak(day.getValue())) withoutBreak++;
        }

        int lateNights = (int) window.stream()
                .filter(s -> s.endMinuteOfDay() > LATE_NIGHT_MINUTE)
                .count();

        int projects = (int) window.stream()
                .map(WorkSample::project)
                .filter(p -> p != null && !p.isBlank())
                .map(p -> p.trim().toLowerCase())
                .distinct()
                .count();

        int windowDays = (int) (to.toEpochDay() - from.toEpochDay()) + 1;

        return new Metrics(
                TimeMath.roundHours(totalHours),
                TimeMath.roundHours(overtime),
                weekendDays,
                lateNights,
                withoutBreak,
                projects,
                windowDays - byDay.size(),
                byDay.size(),
                byDay.isEmpty() ? null : byDay.lastKey());
    }

    public int score(Metrics m) {
        if (m.isEmpty()) return NEUTRAL_SCORE;

        double penalty = 0;
        penalty += capped((m.overtimeHours() - OVERTIME_LIMIT) * 2, 30);
        penalty += capped((m.weekendDays() - WEEKEND_LIMIT) * 6.0, 20);
        penalty += capped((m.lateNightSessions() - LATE_NIGHT_LIMIT) * 3.0, 18);
        penalty += capped((m.daysWithoutBreak() - NO_BREAK_LIMIT) * 4.0, 16);
        penalty += capped((m.activeProjects() - PROJECT_LIMIT) * 3.0, 12);
        penalty += capped((RECOVERY_MINIMUM - m.recoveryDays()) * 5.0, 10);

        return clamp((int) Math.round(100 - penalty));
    }

    public String riskLevel(int score) {
        if (score >= 80) return "low";
        if (score >= 60) return "moderate";
        if (score >= 40) return "high";
        return "critical";
    }

    public List<WellnessDTOs.Factor> factors(Metrics m) {
        if (m.isEmpty()) return List.of();

        return List.of(
                factor("overtime", "Overtime Hours", m.overtimeHours(), OVERTIME_LIMIT, "hours/week",
                        impactOver(m.overtimeHours(), OVERTIME_LIMIT),
                        describeOvertime(m.overtimeHours())),
                factor("weekend", "Weekend Work", m.weekendDays(), WEEKEND_LIMIT, "days",
                        m.weekendDays() > WEEKEND_LIMIT ? "negative" : "positive",
                        m.weekendDays() == 0
                                ? "Kept the weekend clear"
                                : m.weekendDays() + " weekend day(s) worked"),
                factor("late-nights", "Late Night Work", m.lateNightSessions(), LATE_NIGHT_LIMIT, "sessions/week",
                        impactOver(m.lateNightSessions(), LATE_NIGHT_LIMIT),
                        m.lateNightSessions() == 0
                                ? "Nothing logged past 9 PM"
                                : m.lateNightSessions() + " session(s) ran past 9 PM"),
                factor("no-breaks", "No Breaks", m.daysWithoutBreak(), NO_BREAK_LIMIT, "days",
                        impactOver(m.daysWithoutBreak(), NO_BREAK_LIMIT),
                        m.daysWithoutBreak() == 0
                                ? "Breaks logged on every long day"
                                : m.daysWithoutBreak() + " long day(s) with no gap over 30 minutes"),
                factor("projects", "Active Projects", m.activeProjects(), PROJECT_LIMIT, "concurrent projects",
                        impactOver(m.activeProjects(), PROJECT_LIMIT),
                        m.activeProjects() > PROJECT_LIMIT
                                ? "Time split across " + m.activeProjects() + " projects"
                                : "Focused on " + m.activeProjects() + " project(s)"),
                factor("recovery", "Recovery Days", m.recoveryDays(), RECOVERY_MINIMUM, "days off/week",
                        m.recoveryDays() < RECOVERY_MINIMUM ? "negative" : "positive",
                        m.recoveryDays() == 0
                                ? "Worked every day this week"
                                : m.recoveryDays() + " day(s) with nothing logged"));
    }

    public List<WellnessDTOs.Alert> alerts(Metrics m, LocalDate asOf) {
        if (m.isEmpty()) return List.of();

        String detectedAt = (m.lastWorkedDay() == null ? asOf : m.lastWorkedDay()).toString();
        List<WellnessDTOs.Alert> out = new ArrayList<>();

        if (m.overtimeHours() > OVERTIME_LIMIT) {
            out.add(new WellnessDTOs.Alert("overtime", "overtime",
                    severity(m.overtimeHours(), OVERTIME_LIMIT),
                    m.overtimeHours() + " overtime hours this week, limit is " + (int) OVERTIME_LIMIT,
                    detectedAt));
        }
        if (m.weekendDays() > WEEKEND_LIMIT) {
            out.add(new WellnessDTOs.Alert("weekend", "weekend_work",
                    m.weekendDays() >= 2 ? "high" : "moderate",
                    "Worked " + m.weekendDays() + " weekend day(s)",
                    detectedAt));
        }
        if (m.lateNightSessions() > LATE_NIGHT_LIMIT) {
            out.add(new WellnessDTOs.Alert("late-nights", "late_nights",
                    severity(m.lateNightSessions(), LATE_NIGHT_LIMIT),
                    m.lateNightSessions() + " sessions ran past 9 PM this week",
                    detectedAt));
        }
        if (m.daysWithoutBreak() > NO_BREAK_LIMIT) {
            out.add(new WellnessDTOs.Alert("no-breaks", "no_breaks",
                    severity(m.daysWithoutBreak(), NO_BREAK_LIMIT),
                    m.daysWithoutBreak() + " long days with no real break",
                    detectedAt));
        }
        if (m.activeProjects() > PROJECT_LIMIT) {
            out.add(new WellnessDTOs.Alert("projects", "workload",
                    severity(m.activeProjects(), PROJECT_LIMIT),
                    "Split across " + m.activeProjects() + " projects, recommended max is " + PROJECT_LIMIT,
                    detectedAt));
        }
        if (m.recoveryDays() < RECOVERY_MINIMUM) {
            out.add(new WellnessDTOs.Alert("recovery", "vacation",
                    m.recoveryDays() == 0 ? "critical" : "moderate",
                    m.recoveryDays() == 0
                            ? "No days off at all this week"
                            : "Only " + m.recoveryDays() + " day off this week",
                    detectedAt));
        }
        return out;
    }

    public List<String> recommendations(Metrics m) {
        if (m.isEmpty()) {
            return List.of("No hours logged this week, so there is nothing to score yet");
        }

        List<String> out = new ArrayList<>();
        if (m.overtimeHours() > OVERTIME_LIMIT * 2) {
            out.add("Move a couple of tasks off their plate, overtime is more than double the limit");
        } else if (m.overtimeHours() > OVERTIME_LIMIT) {
            out.add("Check what is driving the extra hours before it becomes the norm");
        }
        if (m.weekendDays() > WEEKEND_LIMIT) {
            out.add("Protect the weekend, work is spilling into it");
        }
        if (m.lateNightSessions() > LATE_NIGHT_LIMIT) {
            out.add("Late nights are becoming a habit, check whether the deadlines are realistic");
        }
        if (m.daysWithoutBreak() > NO_BREAK_LIMIT) {
            out.add("Encourage a proper break on long days, none were logged");
        }
        if (m.activeProjects() > PROJECT_LIMIT) {
            out.add("Cut back to around " + PROJECT_LIMIT + " active projects to reduce context switching");
        }
        if (m.recoveryDays() < RECOVERY_MINIMUM) {
            out.add("Book a full day off, there has not been one this week");
        }
        if (out.isEmpty()) {
            out.add("Workload looks healthy, nothing to act on");
        }
        return out;
    }

    // one score per day, each lookng back over its own week. otherwise the chart is just a flat
    // line sitting at todays score
    public List<WellnessDTOs.TrendPoint> trend(List<WorkSample> samples, LocalDate asOf) {
        Map<LocalDate, Double> hoursByDay = samples.stream()
                .collect(Collectors.groupingBy(WorkSample::date,
                        Collectors.summingDouble(WorkSample::hours)));

        List<WellnessDTOs.TrendPoint> points = new ArrayList<>();
        for (int back = TREND_DAYS - 1; back >= 0; back--) {
            LocalDate day = asOf.minusDays(back);
            double dayHours = hoursByDay.getOrDefault(day, 0.0);
            points.add(new WellnessDTOs.TrendPoint(
                    day.toString(),
                    scoreForWeekEnding(samples, day),
                    TimeMath.roundHours(dayHours),
                    TimeMath.roundHours(Math.max(0, dayHours - STANDARD_DAY_HOURS))));
        }
        return points;
    }

    public int scoreForWeekEnding(List<WorkSample> samples, LocalDate day) {
        return score(measure(samples, day.minusDays(SCORE_WINDOW_DAYS - 1L), day));
    }

    // a break is a gap between blocks, not a short block. overlapping entries have to collapse
    // first, otherwise a 9-5 logged as two overlappng halves looks like it had a break
    private boolean hadBreak(List<WorkSample> day) {
        if (day.size() < 2) return false;

        List<WorkSample> ordered = day.stream()
                .sorted(Comparator.comparingInt(WorkSample::startMinuteOfDay))
                .toList();

        int runningEnd = ordered.get(0).endMinuteOfDay();
        for (int i = 1; i < ordered.size(); i++) {
            WorkSample next = ordered.get(i);
            if (next.startMinuteOfDay() - runningEnd >= BREAK_MINUTES) return true;
            runningEnd = Math.max(runningEnd, next.endMinuteOfDay());
        }
        return false;
    }

    private WellnessDTOs.Factor factor(String id, String name, double value, double threshold,
                                       String unit, String impact, String description) {
        return new WellnessDTOs.Factor(id, name, TimeMath.roundHours(value), threshold, unit, impact, description);
    }

    private String describeOvertime(double hours) {
        if (hours <= 0) return "No overtime this week";
        if (hours <= OVERTIME_LIMIT) return hours + " overtime hours, within the limit";
        return hours + " overtime hours, over the " + (int) OVERTIME_LIMIT + " hour limit";
    }

    private String impactOver(double value, double threshold) {
        if (value > threshold) return "negative";
        return value <= threshold / 2 ? "positive" : "neutral";
    }

    private String severity(double value, double threshold) {
        if (threshold <= 0) return value > 0 ? "high" : "low";
        double ratio = value / threshold;
        if (ratio >= 3) return "critical";
        if (ratio >= 2) return "high";
        return "moderate";
    }

    private boolean isWeekend(LocalDate date) {
        DayOfWeek day = date.getDayOfWeek();
        return day == DayOfWeek.SATURDAY || day == DayOfWeek.SUNDAY;
    }

    private double capped(double penalty, double max) {
        return Math.min(Math.max(0, penalty), max);
    }

    private int clamp(int score) {
        return Math.max(0, Math.min(100, score));
    }
}
