package com.example.backend.notification;

public enum NotificationType {
    COMMENT,        // New comment on a project/timesheet
    REPLY,          // Reply to your comment
    MENTION,        // You were mentioned in a comment
    PROJECT_UPDATE, // Project status update
    TIMESHEET_UPDATE, // Timesheet status update
    BUDGET_WARNING, // Project is burning through its budget hours
    TIMER_RUNNING,  // A timer has been left running for a long time
    INVOICE,        // An invoice was generated or changed status
    WEEKLY_REVIEW   // Weekly digest, including gaps in tracked time
}
