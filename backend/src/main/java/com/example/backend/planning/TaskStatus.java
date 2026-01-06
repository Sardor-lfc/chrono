package com.example.backend.planning;

/**
 * Status for planning tasks.
 * Priority order for rollups: BLOCKED > IN_PROGRESS > TODO > DONE
 */
public enum TaskStatus {
    TODO("To Do"),
    IN_PROGRESS("In Progress"),
    DONE("Done"),
    BLOCKED("Blocked");

    private final String displayName;

    TaskStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
