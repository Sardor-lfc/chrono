package com.example.backend.notification;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;

// spring only builds a JavaMailSender when spring.mail.host is set, so on a box with no
// SMTP this logs instead of blowing up every notification that gets raised
@Component
public class NotificationMailer {

    private static final Logger log = LoggerFactory.getLogger(NotificationMailer.class);

    private final ObjectProvider<JavaMailSender> senders;

    @Value("${chrono.mail.from:no-reply@chrono.app}")
    private String from;

    @Value("${chrono.mail.enabled:true}")
    private boolean enabled;

    public NotificationMailer(ObjectProvider<JavaMailSender> senders) {
        this.senders = senders;
    }

    public boolean isAvailable() {
        return enabled && senders.getIfAvailable() != null;
    }

    @Async
    public void send(String to, String subject, String body) {
        if (to == null || to.isBlank()) return;

        JavaMailSender sender = senders.getIfAvailable();
        if (!enabled || sender == null) {
            log.debug("Mail not configured, skipping '{}' to {}", subject, to);
            return;
        }

        try {
            SimpleMailMessage message = new SimpleMailMessage();
            message.setFrom(from);
            message.setTo(to);
            message.setSubject(subject);
            message.setText(body);
            sender.send(message);
            log.info("Sent '{}' to {}", subject, to);
        } catch (Exception err) {
            // a bounced notification must never take down the request that raised it
            log.warn("Could not send '{}' to {}: {}", subject, to, err.getMessage());
        }
    }
}
