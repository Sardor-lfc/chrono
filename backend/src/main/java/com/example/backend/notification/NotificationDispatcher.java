package com.example.backend.notification;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

// a notification row only shows up if the user opens the bell menu, so this decides
// whether it also goes out by mail now or waits for the digest
@Component
public class NotificationDispatcher {

    private static final Logger log = LoggerFactory.getLogger(NotificationDispatcher.class);

    private final NotificationPreferences preferences;
    private final NotificationMailer mailer;

    public NotificationDispatcher(NotificationPreferences preferences, NotificationMailer mailer) {
        this.preferences = preferences;
        this.mailer = mailer;
    }

    public void dispatch(Notification notification) {
        if (notification == null) return;

        String email = notification.getUserEmail();
        if (email == null || email.isBlank()) return;

        String frequency = preferences.frequency(email);
        if (!"immediate".equalsIgnoreCase(frequency)) {
            log.debug("Holding '{}' for the {} digest", notification.getTitle(), frequency);
            return;
        }

        if (!preferences.wantsEmailFor(email, notification.getType())) return;

        mailer.send(email, notification.getTitle(), bodyOf(notification));
    }

    private String bodyOf(Notification n) {
        StringBuilder body = new StringBuilder(n.getMessage() == null ? "" : n.getMessage());
        if (n.getEntityType() != null && n.getEntityId() != null) {
            body.append("\n\nRelated ").append(n.getEntityType()).append(" #").append(n.getEntityId());
        }
        body.append("\n\nYou can change what you get emailed about in Chrono under Settings, Notifications.");
        return body.toString();
    }
}
