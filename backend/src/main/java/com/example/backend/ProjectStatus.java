package com.example.backend;

public enum ProjectStatus {
    IN_PROGRESS("in-progress"),
    COMPLETED("completed");

    private final String wire;

    ProjectStatus(String wire) {
        this.wire = wire;
    }

    public String wire() {
        return wire;
    }

    public static ProjectStatus fromWire(String value) {
        if (value == null || value.isBlank()) return null;
        String normalized = value.trim().toLowerCase();
        for (ProjectStatus s : values()) {
            if (s.wire.equals(normalized)) return s;
        }
        throw new IllegalArgumentException("unknown project status: " + value);
    }
}
