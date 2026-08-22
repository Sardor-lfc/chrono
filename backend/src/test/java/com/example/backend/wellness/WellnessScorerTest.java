package com.example.backend.wellness;

import org.junit.jupiter.api.Test;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class WellnessScorerTest {

    private final WellnessScorer scorer = new WellnessScorer();

    // fixed Monday, otherwise the weekend assertons drift with the calendar
    private static final LocalDate MONDAY = LocalDate.of(2026, 8, 17);
    private static final LocalDate SUNDAY = MONDAY.plusDays(6);

    private WorkSample block(LocalDate date, String start, String end, String project) {
        WorkSample sample = WorkSample.of(date, start, end, project);
        assertNotNull(sample, "test fixture built an unusable sample");
        return sample;
    }

    private WellnessScorer.Metrics week(List<WorkSample> samples) {
        return scorer.measure(samples, MONDAY, SUNDAY);
    }

    @Test
    void scoresNeutralWhenNothingIsLogged() {
        WellnessScorer.Metrics m = week(List.of());

        assertTrue(m.isEmpty());
        assertEquals(75, scorer.score(m));
        assertEquals("moderate", scorer.riskLevel(scorer.score(m)));
        assertTrue(scorer.factors(m).isEmpty());
        assertTrue(scorer.alerts(m, SUNDAY).isEmpty());
    }

    @Test
    void healthyWeekScoresLowRisk() {
        List<WorkSample> samples = new ArrayList<>();
        for (int day = 0; day < 5; day++) {
            LocalDate date = MONDAY.plusDays(day);
            samples.add(block(date, "09:00", "12:30", "Apollo"));
            samples.add(block(date, "13:30", "17:00", "Apollo"));
        }

        WellnessScorer.Metrics m = week(samples);

        assertEquals(35.0, m.totalHours(), 0.01);
        assertEquals(0, m.overtimeHours(), 0.01);
        assertEquals(0, m.weekendDays());
        assertEquals(0, m.lateNightSessions());
        assertEquals(0, m.daysWithoutBreak());
        assertEquals(2, m.recoveryDays());
        assertEquals(100, scorer.score(m));
        assertEquals("low", scorer.riskLevel(scorer.score(m)));
        assertTrue(scorer.alerts(m, SUNDAY).isEmpty());
    }

    @Test
    void overtimeOnlyCountsHoursPastEightInADay() {
        List<WorkSample> samples = List.of(
                block(MONDAY, "09:00", "20:00", "Apollo"),
                block(MONDAY.plusDays(1), "09:00", "17:00", "Apollo"));

        WellnessScorer.Metrics m = week(samples);

        assertEquals(19.0, m.totalHours(), 0.01);
        assertEquals(3.0, m.overtimeHours(), 0.01);
    }

    @Test
    void heavyOvertimeDropsScoreAndRaisesAlert() {
        List<WorkSample> samples = new ArrayList<>();
        for (int day = 0; day < 7; day++) {
            samples.add(block(MONDAY.plusDays(day), "08:00", "22:00", "Apollo"));
        }

        WellnessScorer.Metrics m = week(samples);
        int score = scorer.score(m);

        assertEquals(42.0, m.overtimeHours(), 0.01);
        assertEquals(2, m.weekendDays());
        assertEquals(0, m.recoveryDays());
        assertTrue(score < 40, "expected a critical score, got " + score);
        assertEquals("critical", scorer.riskLevel(score));

        List<String> types = scorer.alerts(m, SUNDAY).stream().map(WellnessDTOs.Alert::type).toList();
        assertTrue(types.contains("overtime"));
        assertTrue(types.contains("weekend_work"));
        assertTrue(types.contains("vacation"));
    }

    @Test
    void weekendWorkIsCountedByDayNotByBlock() {
        LocalDate saturday = MONDAY.plusDays(5);
        assertEquals(DayOfWeek.SATURDAY, saturday.getDayOfWeek());

        List<WorkSample> samples = List.of(
                block(saturday, "09:00", "11:00", "Apollo"),
                block(saturday, "13:00", "15:00", "Apollo"));

        assertEquals(1, week(samples).weekendDays());
    }

    @Test
    void aBlockRunningPastNineCountsAsALateNight() {
        List<WorkSample> samples = List.of(
                block(MONDAY, "09:00", "17:00", "Apollo"),
                block(MONDAY.plusDays(1), "14:00", "21:30", "Apollo"));

        assertEquals(1, week(samples).lateNightSessions());
    }

    @Test
    void aBlockCrossingMidnightCountsAsALateNight() {
        List<WorkSample> samples = List.of(block(MONDAY, "22:00", "02:00", "Apollo"));

        WellnessScorer.Metrics m = week(samples);

        assertEquals(1, m.lateNightSessions());
        assertEquals(4.0, m.totalHours(), 0.01);
    }

    @Test
    void aGapOverThirtyMinutesCountsAsABreak() {
        List<WorkSample> withBreak = List.of(
                block(MONDAY, "09:00", "12:00", "Apollo"),
                block(MONDAY, "13:00", "18:00", "Apollo"));

        assertEquals(0, week(withBreak).daysWithoutBreak());
    }

    @Test
    void aShortGapDoesNotCountAsABreak() {
        List<WorkSample> noBreak = List.of(
                block(MONDAY, "09:00", "12:00", "Apollo"),
                block(MONDAY, "12:10", "18:00", "Apollo"));

        assertEquals(1, week(noBreak).daysWithoutBreak());
    }

    @Test
    void overlappingBlocksDoNotFakeABreak() {
        // loggng 9-5 twice against two projects used to read as a gap between the end of the
        // first block and the start of the second
        List<WorkSample> overlapping = List.of(
                block(MONDAY, "09:00", "17:00", "Apollo"),
                block(MONDAY, "10:00", "18:00", "Borealis"));

        assertEquals(1, week(overlapping).daysWithoutBreak());
    }

    @Test
    void shortDaysAreNotPenalisedForSkippingBreaks() {
        List<WorkSample> samples = List.of(block(MONDAY, "09:00", "13:00", "Apollo"));

        assertEquals(0, week(samples).daysWithoutBreak());
    }

    @Test
    void projectsAreCountedCaseInsensitively() {
        List<WorkSample> samples = List.of(
                block(MONDAY, "09:00", "10:00", "Apollo"),
                block(MONDAY, "11:00", "12:00", "apollo"),
                block(MONDAY, "13:00", "14:00", "Borealis"),
                block(MONDAY, "15:00", "16:00", null));

        assertEquals(2, week(samples).activeProjects());
    }

    @Test
    void recoveryDaysAreDaysWithNothingLogged() {
        List<WorkSample> samples = List.of(
                block(MONDAY, "09:00", "17:00", "Apollo"),
                block(MONDAY.plusDays(1), "09:00", "17:00", "Apollo"));

        WellnessScorer.Metrics m = week(samples);

        assertEquals(2, m.daysWorked());
        assertEquals(5, m.recoveryDays());
    }

    @Test
    void trendReturnsFourteenPointsOldestFirst() {
        List<WorkSample> samples = List.of(block(SUNDAY, "09:00", "18:00", "Apollo"));

        List<WellnessDTOs.TrendPoint> trend = scorer.trend(samples, SUNDAY);

        assertEquals(WellnessScorer.TREND_DAYS, trend.size());
        assertEquals(SUNDAY.minusDays(WellnessScorer.TREND_DAYS - 1L).toString(), trend.get(0).date());
        assertEquals(SUNDAY.toString(), trend.get(trend.size() - 1).date());
        assertEquals(9.0, trend.get(trend.size() - 1).workHours(), 0.01);
        assertEquals(1.0, trend.get(trend.size() - 1).overtimeHours(), 0.01);
    }

    @Test
    void theLastTrendPointMatchesTheHeadlineScore() {
        List<WorkSample> samples = new ArrayList<>();
        for (int day = 0; day < 7; day++) {
            samples.add(block(MONDAY.plusDays(day), "08:00", "19:00", "Apollo"));
        }

        List<WellnessDTOs.TrendPoint> trend = scorer.trend(samples, SUNDAY);
        int headline = scorer.score(scorer.measure(
                samples, SUNDAY.minusDays(WellnessScorer.SCORE_WINDOW_DAYS - 1L), SUNDAY));

        assertEquals(headline, trend.get(trend.size() - 1).score());
    }

    @Test
    void factorsFlagBreachesAsNegative() {
        List<WorkSample> samples = new ArrayList<>();
        for (int day = 0; day < 7; day++) {
            samples.add(block(MONDAY.plusDays(day), "08:00", "22:00", "Apollo"));
        }

        List<WellnessDTOs.Factor> negative = scorer.factors(week(samples)).stream()
                .filter(f -> f.impact().equals("negative"))
                .toList();

        List<String> names = negative.stream().map(WellnessDTOs.Factor::name).toList();
        assertTrue(names.contains("Overtime Hours"));
        assertTrue(names.contains("Weekend Work"));
        assertTrue(names.contains("Recovery Days"));
    }

    @Test
    void recommendationsSayNothingToActOnWhenTheWeekIsClean() {
        List<WorkSample> samples = new ArrayList<>();
        for (int day = 0; day < 5; day++) {
            LocalDate date = MONDAY.plusDays(day);
            samples.add(block(date, "09:00", "12:30", "Apollo"));
            samples.add(block(date, "13:30", "17:00", "Apollo"));
        }

        List<String> advice = scorer.recommendations(week(samples));

        assertEquals(1, advice.size());
        assertTrue(advice.get(0).contains("healthy"));
    }

    @Test
    void samplesOutsideTheWindowAreIgnored() {
        List<WorkSample> samples = List.of(
                block(MONDAY.minusDays(1), "09:00", "17:00", "Apollo"),
                block(MONDAY, "09:00", "17:00", "Apollo"),
                block(SUNDAY.plusDays(1), "09:00", "17:00", "Apollo"));

        assertEquals(8.0, week(samples).totalHours(), 0.01);
    }

    @Test
    void unusableTimesAreRejectedAtTheSampleBoundary() {
        assertNull(WorkSample.of(MONDAY, "09:00", "09:00", "Apollo"));
        assertNull(WorkSample.of(MONDAY, "not-a-time", "17:00", "Apollo"));
        assertNull(WorkSample.of(null, "09:00", "17:00", "Apollo"));
    }
}
