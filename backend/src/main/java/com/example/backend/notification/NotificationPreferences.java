package com.example.backend.notification;

import java.util.Optional;

import org.springframework.stereotype.Component;

import com.example.demo.model.UserNotificationSettings;
import com.example.demo.repository.UserNotificationSettingsRepository;
import com.example.demo.repository.UserRepository;

// maps a notification type onto the settings toggle that governs it, so switching
// something off in Settings actually stops the mail
@Component
public class NotificationPreferences {

    private final UserRepository users;
    private final UserNotificationSettingsRepository settings;

    public NotificationPreferences(UserRepository users, UserNotificationSettingsRepository settings) {
        this.users = users;
        this.settings = settings;
    }

    public Optional<UserNotificationSettings> forUser(String email) {
        return users.findByEmail(email).flatMap(u -> settings.findByUserId(u.getId()));
    }

    public String frequency(String email) {
        return forUser(email).map(UserNotificationSettings::getFrequency).orElse("immediate");
    }

    public boolean wantsWeeklyReport(String email) {
        return forUser(email).map(s -> flag(s.getEmailWeeklyReports(), false)).orElse(false);
    }

    public boolean wantsTimerAlerts(String email) {
        return forUser(email).map(s -> flag(s.getPushTimerAlerts(), true)).orElse(true);
    }

    public boolean wantsEmailFor(String email, NotificationType type) {
        Optional<UserNotificationSettings> found = forUser(email);
        if (found.isEmpty()) return defaultFor(type);

        UserNotificationSettings s = found.get();
        return switch (type) {
            case COMMENT, REPLY, MENTION -> flag(s.getInAppMentions(), true) && flag(s.getEmailProjectUpdates(), true);
            case PROJECT_UPDATE, BUDGET_WARNING -> flag(s.getEmailProjectUpdates(), true);
            case TIMESHEET_UPDATE, INVOICE -> flag(s.getInAppApprovals(), true);
            case TIMER_RUNNING -> flag(s.getPushTimerAlerts(), true);
            case WEEKLY_REVIEW -> flag(s.getEmailWeeklyReports(), false);
        };
    }

    private boolean defaultFor(NotificationType type) {
        return type != NotificationType.WEEKLY_REVIEW;
    }

    private boolean flag(Boolean value, boolean fallback) {
        return value == null ? fallback : value;
    }
}
