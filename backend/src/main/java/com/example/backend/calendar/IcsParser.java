package com.example.backend.calendar;

import java.time.DayOfWeek;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.time.ZonedDateTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.time.temporal.TemporalAdjusters;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

public final class IcsParser {

    private static final DateTimeFormatter DATE_TIME = DateTimeFormatter.ofPattern("yyyyMMdd'T'HHmmss");
    private static final DateTimeFormatter HH_MM = DateTimeFormatter.ofPattern("HH:mm");
    private static final Map<String, DayOfWeek> DAYS = Map.of(
            "MO", DayOfWeek.MONDAY, "TU", DayOfWeek.TUESDAY, "WE", DayOfWeek.WEDNESDAY,
            "TH", DayOfWeek.THURSDAY, "FR", DayOfWeek.FRIDAY, "SA", DayOfWeek.SATURDAY, "SU", DayOfWeek.SUNDAY);

    private IcsParser() {
    }

    private static class Prop {
        final String value;
        final Map<String, String> params;

        Prop(String value, Map<String, String> params) {
            this.value = value;
            this.params = params;
        }
    }

    private static class VEvent {
        final Map<String, Prop> props = new HashMap<>();
        final List<Prop> exdates = new ArrayList<>();

        Prop get(String name) {
            return props.get(name);
        }
    }

    public static List<ExternalEvent> parse(String ics, ZoneId userZone, LocalDate from, LocalDate to, String calendar) {
        List<VEvent> events = readEvents(ics);

        Set<String> overridden = new HashSet<>();
        for (VEvent ev : events) {
            Prop rid = ev.get("RECURRENCE-ID");
            Prop uid = ev.get("UID");
            if (rid == null || uid == null) continue;
            ZonedDateTime at = parseDateTime(rid, userZone);
            if (at != null) overridden.add(uid.value + "|" + at.toInstant());
        }

        List<ExternalEvent> out = new ArrayList<>();
        for (VEvent ev : events) {
            Prop status = ev.get("STATUS");
            if (status != null && "CANCELLED".equalsIgnoreCase(status.value)) continue;

            ZonedDateTime start = parseDateTime(ev.get("DTSTART"), userZone);
            if (start == null) continue;

            Duration length = lengthOf(ev, start, userZone);
            String uid = ev.get("UID") != null ? ev.get("UID").value : "";
            String title = ev.get("SUMMARY") != null ? unescape(ev.get("SUMMARY").value) : "(No title)";

            List<ZonedDateTime> starts;
            if (ev.get("RRULE") != null && ev.get("RECURRENCE-ID") == null) {
                Set<Instant> skip = new HashSet<>();
                for (Prop ex : ev.exdates) {
                    for (String part : ex.value.split(",")) {
                        ZonedDateTime at = parseDateTime(new Prop(part, ex.params), userZone);
                        if (at != null) skip.add(at.toInstant());
                    }
                }
                starts = new ArrayList<>();
                for (ZonedDateTime occ : expand(start, ev.get("RRULE").value, from)) {
                    if (skip.contains(occ.toInstant())) continue;
                    if (overridden.contains(uid + "|" + occ.toInstant())) continue;
                    starts.add(occ);
                }
            } else {
                starts = List.of(start);
            }

            for (ZonedDateTime occ : starts) {
                ZonedDateTime s = occ.withZoneSameInstant(userZone);
                ZonedDateTime e = s.plus(length);
                LocalDate day = s.toLocalDate();
                if (day.isBefore(from) || day.isAfter(to)) continue;

                String end = e.toLocalDate().isAfter(day) ? "23:59" : e.format(HH_MM);
                out.add(new ExternalEvent(uid, title, day, s.format(HH_MM), end, calendar));
            }
        }

        out.sort(Comparator.comparing(ExternalEvent::date).thenComparing(ExternalEvent::startTime));
        return out;
    }

    private static List<VEvent> readEvents(String ics) {
        String unfolded = ics.replace("\r\n", "\n").replace("\n ", "").replace("\n\t", "");
        List<VEvent> events = new ArrayList<>();
        VEvent current = null;

        for (String line : unfolded.split("\n")) {
            if (line.equals("BEGIN:VEVENT")) {
                current = new VEvent();
                continue;
            }
            if (line.equals("END:VEVENT")) {
                if (current != null) events.add(current);
                current = null;
                continue;
            }
            if (current == null) continue;

            int colon = valueStart(line);
            if (colon < 0) continue;

            String[] head = line.substring(0, colon).split(";");
            Map<String, String> params = new HashMap<>();
            for (int i = 1; i < head.length; i++) {
                int eq = head[i].indexOf('=');
                if (eq > 0) params.put(head[i].substring(0, eq).toUpperCase(), head[i].substring(eq + 1).replace("\"", ""));
            }
            String name = head[0].toUpperCase();
            Prop prop = new Prop(line.substring(colon + 1).trim(), params);

            if (name.equals("EXDATE")) current.exdates.add(prop);
            else current.props.putIfAbsent(name, prop);
        }
        return events;
    }

    private static int valueStart(String line) {
        boolean quoted = false;
        for (int i = 0; i < line.length(); i++) {
            char c = line.charAt(i);
            if (c == '"') quoted = !quoted;
            else if (c == ':' && !quoted) return i;
        }
        return -1;
    }

    private static ZonedDateTime parseDateTime(Prop prop, ZoneId fallback) {
        if (prop == null) return null;
        String v = prop.value;
        if (v.length() < 15 || "DATE".equalsIgnoreCase(prop.params.get("VALUE"))) return null;

        try {
            if (v.endsWith("Z")) {
                return LocalDateTime.parse(v.substring(0, 15), DATE_TIME).atZone(ZoneOffset.UTC);
            }
            return LocalDateTime.parse(v.substring(0, 15), DATE_TIME).atZone(zoneOf(prop.params.get("TZID"), fallback));
        } catch (Exception err) {
            return null;
        }
    }

    private static ZoneId zoneOf(String tzid, ZoneId fallback) {
        if (tzid == null || tzid.isBlank()) return fallback;
        try {
            return ZoneId.of(tzid);
        } catch (Exception err) {
            return fallback;
        }
    }

    private static Duration lengthOf(VEvent ev, ZonedDateTime start, ZoneId zone) {
        ZonedDateTime end = parseDateTime(ev.get("DTEND"), zone);
        if (end != null && end.isAfter(start)) return Duration.between(start, end);

        Prop dur = ev.get("DURATION");
        if (dur != null) {
            try {
                return Duration.parse(dur.value);
            } catch (Exception ignored) {
            }
        }
        return Duration.ofHours(1);
    }

    private static List<ZonedDateTime> expand(ZonedDateTime start, String rrule, LocalDate from) {
        Map<String, String> rule = new HashMap<>();
        for (String part : rrule.split(";")) {
            int eq = part.indexOf('=');
            if (eq > 0) rule.put(part.substring(0, eq).toUpperCase(), part.substring(eq + 1));
        }

        String freq = rule.getOrDefault("FREQ", "");
        if (!freq.equals("DAILY") && !freq.equals("WEEKLY")) return List.of(start);

        int interval = Math.max(1, toInt(rule.get("INTERVAL"), 1));
        Integer count = rule.containsKey("COUNT") ? toInt(rule.get("COUNT"), 1) : null;
        LocalDate until = null;
        if (rule.containsKey("UNTIL") && rule.get("UNTIL").length() >= 8) {
            until = LocalDate.parse(rule.get("UNTIL").substring(0, 8), DateTimeFormatter.BASIC_ISO_DATE);
        }

        Set<DayOfWeek> byDay = new HashSet<>();
        if (rule.containsKey("BYDAY")) {
            for (String d : rule.get("BYDAY").split(",")) {
                DayOfWeek day = d.length() >= 2 ? DAYS.get(d.substring(d.length() - 2).toUpperCase()) : null;
                if (day != null) byDay.add(day);
            }
        }
        if (byDay.isEmpty()) byDay.add(start.getDayOfWeek());

        LocalDate first = start.toLocalDate();
        LocalDate anchor = first.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY));
        LocalDate stop = from.plusDays(400);
        LocalDate day = count == null && first.isBefore(from.minusDays(1)) ? from.minusDays(1) : first;

        List<ZonedDateTime> out = new ArrayList<>();
        int seen = 0;

        for (; !day.isAfter(stop); day = day.plusDays(1)) {
            if (until != null && day.isAfter(until)) break;

            boolean hit;
            if (freq.equals("DAILY")) {
                hit = ChronoUnit.DAYS.between(first, day) % interval == 0;
            } else {
                long weeks = ChronoUnit.WEEKS.between(anchor, day.with(TemporalAdjusters.previousOrSame(DayOfWeek.MONDAY)));
                hit = weeks % interval == 0 && byDay.contains(day.getDayOfWeek());
            }
            if (!hit) continue;

            seen++;
            if (count != null && seen > count) break;
            out.add(ZonedDateTime.of(day, start.toLocalTime(), start.getZone()));
        }
        return out;
    }

    private static int toInt(String s, int fallback) {
        try {
            return Integer.parseInt(s);
        } catch (Exception err) {
            return fallback;
        }
    }

    private static String unescape(String s) {
        return s.replace("\\n", " ").replace("\\N", " ").replace("\\,", ",").replace("\\;", ";").replace("\\\\", "\\");
    }
}
