package com.example.backend.notification;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import com.example.backend.review.WeeklyReviewService;
import com.example.backend.review.WeeklyReviewService.DayReview;
import com.example.backend.review.WeeklyReviewService.WeekReview;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;

// rolls up whatever the dispatcher held back for daily or weekly delivery. monday morning
// also carries the weekly review, that's the moment last week is still fixable
@Component
public class NotificationDigestScheduler {

    private static final Logger log = LoggerFactory.getLogger(NotificationDigestScheduler.class);

    private final UserRepository users;
    private final NotificationRepository notifications;
    private final NotificationPreferences preferences;
    private final NotificationMailer mailer;
    private final WeeklyReviewService reviews;

    public NotificationDigestScheduler(UserRepository users,
                                       NotificationRepository notifications,
                                       NotificationPreferences preferences,
                                       NotificationMailer mailer,
                                       WeeklyReviewService reviews) {
        this.users = users;
        this.notifications = notifications;
        this.preferences = preferences;
        this.mailer = mailer;
        this.reviews = reviews;
    }

    @Scheduled(cron = "${chrono.digest.daily-cron:0 0 8 * * *}")
    public void sendDailyDigests() {
        if (!mailer.isAvailable()) return;

        LocalDateTime since = LocalDateTime.now().minusDays(1);
        int sent = 0;

        for (User user : users.findAll()) {
            String email = user.getEmail();
            if (!"daily".equalsIgnoreCase(preferences.frequency(email))) continue;

            List<Notification> pending = notifications
                    .findByUserEmailAndCreatedAtAfterOrderByCreatedAtDesc(email, since);
            if (pending.isEmpty()) continue;

            mailer.send(email,
                    "Chrono: " + pending.size() + " update" + (pending.size() == 1 ? "" : "s") + " from yesterday",
                    digestBody(pending));
            sent++;
        }

        if (sent > 0) log.info("Sent {} daily digests", sent);
    }

    @Scheduled(cron = "${chrono.digest.weekly-cron:0 0 8 * * MON}")
    public void sendWeeklyDigests() {
        if (!mailer.isAvailable()) return;

        LocalDateTime since = LocalDateTime.now().minusWeeks(1);
        int sent = 0;

        for (User user : users.findAll()) {
            String email = user.getEmail();
            boolean wantsReview = preferences.wantsWeeklyReport(email);
            boolean wantsDigest = "weekly".equalsIgnoreCase(preferences.frequency(email));
            if (!wantsReview && !wantsDigest) continue;

            StringBuilder body = new StringBuilder();

            if (wantsReview) {
                LocalDate lastWeek = reviews.weekStartFor(email, null).minusWeeks(1);
                body.append(reviewBody(reviews.review(email, lastWeek))).append("\n\n");
            }
            if (wantsDigest) {
                List<Notification> pending = notifications
                        .findByUserEmailAndCreatedAtAfterOrderByCreatedAtDesc(email, since);
                if (!pending.isEmpty()) {
                    body.append(digestBody(pending));
                }
            }

            if (body.length() == 0) continue;

            mailer.send(email, "Chrono: your week in review", body.toString());
            sent++;
        }

        if (sent > 0) log.info("Sent {} weekly digests", sent);
    }

    private String digestBody(List<Notification> pending) {
        StringBuilder body = new StringBuilder("Here is what happened in Chrono:\n\n");
        for (Notification n : pending) {
            body.append("- ").append(n.getTitle());
            if (n.getMessage() != null && !n.getMessage().isBlank()) {
                body.append(": ").append(n.getMessage());
            }
            body.append("\n");
        }
        body.append("\nYou can change how often you get these under Settings, Notifications.");
        return body.toString();
    }

    private String reviewBody(WeekReview review) {
        StringBuilder body = new StringBuilder();
        body.append("Week of ").append(review.weekStart()).append(" to ").append(review.weekEnd()).append("\n\n");
        body.append("Tracked: ").append(review.totalHours()).append("h across ")
            .append(review.entryCount()).append(" entries\n");
        body.append("Billable: ").append(review.billableHours()).append("h (")
            .append(review.billablePercent()).append("%), ").append(review.billableAmount()).append("\n\n");

        if (!review.highlights().isEmpty()) {
            body.append("Worth a look:\n");
            for (String highlight : review.highlights()) {
                body.append("- ").append(highlight).append("\n");
            }
            body.append("\n");
        }

        body.append("Day by day:\n");
        for (DayReview day : review.days()) {
            if (day.weekend() && day.hours() == 0) continue;
            body.append("- ").append(day.dayName()).append(": ").append(day.hours()).append("h");
            if (!day.flags().isEmpty()) {
                body.append("  [").append(String.join(", ", day.flags())).append("]");
            }
            body.append("\n");
        }

        return body.toString();
    }
}
