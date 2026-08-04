package com.example.backend.time;

import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.ZoneId;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;

// entries store "HH:mm" plus a date, so a block running past midnight comes out negative.
// every caller used to patch that up itself, this is the one place that does it now
public final class TimeMath {

    public static final DateTimeFormatter HHMM = DateTimeFormatter.ofPattern("HH:mm");

    private static final long MINUTES_IN_DAY = 24 * 60;

    private TimeMath() {
    }

    public static LocalTime parseTime(String raw) {
        if (raw == null || raw.isBlank()) return null;
        String value = raw.trim();
        try {
            if (value.length() == 4 && value.charAt(1) == ':') {
                value = "0" + value;
            }
            if (value.length() > 5) {
                value = value.substring(0, 5);
            }
            return LocalTime.parse(value, HHMM);
        } catch (Exception err) {
            return null;
        }
    }

    public static String formatTime(LocalTime time) {
        return time == null ? null : time.format(HHMM);
    }

    public static long minutesBetween(LocalTime start, LocalTime end) {
        if (start == null || end == null) return -1;
        long minutes = ChronoUnit.MINUTES.between(start, end);
        return minutes < 0 ? minutes + MINUTES_IN_DAY : minutes;
    }

    public static long minutesBetween(String start, String end) {
        return minutesBetween(parseTime(start), parseTime(end));
    }

    public static double hoursBetween(String start, String end) {
        long minutes = minutesBetween(start, end);
        return minutes < 0 ? 0 : minutes / 60.0;
    }

    public static double roundHours(double hours) {
        return Math.round(hours * 100.0) / 100.0;
    }

    public static Instant startInstant(LocalDate date, String start, ZoneId zone) {
        LocalTime time = parseTime(start);
        if (date == null || time == null) return null;
        return date.atTime(time).atZone(zone).toInstant();
    }

    // rolls onto the next day when the block crosses midnight, so end is always after start
    public static Instant endInstant(LocalDate date, String start, String end, ZoneId zone) {
        Instant from = startInstant(date, start, zone);
        long minutes = minutesBetween(start, end);
        if (from == null || minutes < 0) return null;
        return from.plus(Duration.ofMinutes(minutes));
    }

    public static String describeDuration(long minutes) {
        if (minutes < 0) return "0m";
        long hours = minutes / 60;
        long rest = minutes % 60;
        if (hours == 0) return rest + "m";
        if (rest == 0) return hours + "h";
        return hours + "h " + rest + "m";
    }
}
