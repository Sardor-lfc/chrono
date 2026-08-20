package com.example.backend.wellness;

import com.example.backend.time.TimeMath;

import java.time.LocalDate;
import java.time.LocalTime;

// one block of worked time with no trace of where it came from. the owners own blocks come out
// of activity_entries and the teammates out of team_member_work_logs, and once they are in this
// shape the scorer treats them exactly the same.
public record WorkSample(LocalDate date, LocalTime start, long minutes, String project) {

    static WorkSample of(LocalDate date, String start, String end, String project) {
        LocalTime from = TimeMath.parseTime(start);
        long minutes = TimeMath.minutesBetween(start, end);
        if (date == null || from == null || minutes <= 0) return null;
        return new WorkSample(date, from, minutes, project);
    }

    public double hours() {
        return minutes / 60.0;
    }

    public int startMinuteOfDay() {
        return start.getHour() * 60 + start.getMinute();
    }

    // goes past 24:00 when the block runs into the next morning. thats exactly what makes it a
    // late night so dont wrap it back around
    public int endMinuteOfDay() {
        return (int) (startMinuteOfDay() + minutes);
    }
}
