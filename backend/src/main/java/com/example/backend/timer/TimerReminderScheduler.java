package com.example.backend.timer;

import java.time.Duration;
import java.time.Instant;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.example.backend.notification.NotificationPreferences;
import com.example.backend.notification.NotificationService;
import com.example.backend.notification.NotificationType;
import com.example.backend.time.TimeMath;

// somebody starts a timer at 09:00, closes the laptop, and finds a fourteen hour block the
// next morning. this nudges them while the day is still fixable
@Component
public class TimerReminderScheduler {

    private static final Logger log = LoggerFactory.getLogger(TimerReminderScheduler.class);

    private final RunningTimerRepository timers;
    private final NotificationService notifications;
    private final NotificationPreferences preferences;

    @Value("${chrono.timer.reminder-after-hours:4}")
    private long reminderAfterHours;

    @Value("${chrono.timer.reminder-repeat-hours:2}")
    private long repeatAfterHours;

    public TimerReminderScheduler(RunningTimerRepository timers,
                                  NotificationService notifications,
                                  NotificationPreferences preferences) {
        this.timers = timers;
        this.notifications = notifications;
        this.preferences = preferences;
    }

    @Scheduled(fixedDelayString = "${chrono.timer.reminder-check-ms:900000}", initialDelay = 120000)
    @Transactional
    public void nudgeLongRunningTimers() {
        Instant cutoff = Instant.now().minus(Duration.ofHours(reminderAfterHours));
        List<RunningTimer> stale = timers.findByStartedAtBefore(cutoff);
        if (stale.isEmpty()) return;

        Instant repeatCutoff = Instant.now().minus(Duration.ofHours(repeatAfterHours));

        for (RunningTimer timer : stale) {
            if (timer.getLastReminderAt() != null && timer.getLastReminderAt().isAfter(repeatCutoff)) continue;
            if (!preferences.wantsTimerAlerts(timer.getUserEmail())) continue;

            long minutes = timer.elapsedSeconds() / 60;
            String elapsed = TimeMath.describeDuration(minutes);

            notifications.notifySystem(
                    timer.getUserEmail(),
                    NotificationType.TIMER_RUNNING,
                    "Timer still running (" + elapsed + ")",
                    "Your timer on '" + timer.getCategory() + "' has been going for " + elapsed
                            + ". Stop it if you have finished, or discard it if you forgot about it.",
                    "timer",
                    timer.getId());

            timer.setLastReminderAt(Instant.now());
            timers.save(timer);
            log.info("Nudged {} about a timer running for {}", timer.getUserEmail(), elapsed);
        }
    }
}
