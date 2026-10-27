package com.example.backend.calendar;

import java.time.LocalDate;

public record ExternalEvent(
        String uid,
        String title,
        LocalDate date,
        String startTime,
        String endTime,
        String calendar) {
}
