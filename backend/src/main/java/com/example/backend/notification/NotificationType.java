package com.example.backend.notification;

public enum NotificationType {
    COMMENT,        // New comment on a project/timesheet
    REPLY,          // Reply to your comment
    MENTION,        // You were mentioned in a comment
    PROJECT_UPDATE, // Project status update
    TIMESHEET_UPDATE // Timesheet status update
}
