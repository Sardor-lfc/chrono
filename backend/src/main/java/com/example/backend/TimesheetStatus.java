package com.example.backend;

public enum TimesheetStatus {
    PENDING, APPROVED, REJECTED;

    public boolean canTransitionTo(TimesheetStatus next) {
        return this == PENDING && (next == APPROVED || next == REJECTED);
    }

    public String wire() {
        return name().toLowerCase();
    }

    public static TimesheetStatus fromWire(String value) {
        if (value == null || value.isBlank()) return null;
        return TimesheetStatus.valueOf(value.trim().toUpperCase());
    }
}
