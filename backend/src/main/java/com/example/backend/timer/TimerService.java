package com.example.backend.timer;

import java.time.Duration;
import java.time.Instant;
import java.time.LocalDateTime;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.backend.ActivityEntry;
import com.example.backend.ActivityService;
import com.example.backend.billing.RateResolver;
import com.example.backend.exception.ConflictException;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.time.TimeMath;
import com.example.backend.time.UserZone;

@Service
public class TimerService {

    private static final Logger log = LoggerFactory.getLogger(TimerService.class);

    private final RunningTimerRepository timers;
    private final ActivityService activities;
    private final RateResolver rates;
    private final UserZone zones;

    public TimerService(RunningTimerRepository timers,
                        ActivityService activities,
                        RateResolver rates,
                        UserZone zones) {
        this.timers = timers;
        this.activities = activities;
        this.rates = rates;
        this.zones = zones;
    }

    public Optional<TimerDTO> current(String userEmail) {
        return timers.findByUserEmail(userEmail).map(t -> TimerDTO.from(t, rateFor(userEmail, t)));
    }

    @Transactional
    public TimerDTO start(StartTimerRequest request, String userEmail) {
        Optional<RunningTimer> existing = timers.findByUserEmail(userEmail);
        if (existing.isPresent()) {
            if (!Boolean.TRUE.equals(request.getReplaceRunning())) {
                throw new ConflictException("A timer is already running. Stop it first, or start with replaceRunning.");
            }
            stop(userEmail);
        }

        String category = request.getCategory();
        if (category == null || category.isBlank()) {
            category = "General";
        }

        RunningTimer timer = new RunningTimer(userEmail, category.trim(), Instant.now());
        timer.setProjectName(trimOrNull(request.getProjectName()));
        timer.setClientName(trimOrNull(request.getClientName()));
        timer.setDescription(trimOrNull(request.getDescription()));
        timer.setBillable(Boolean.TRUE.equals(request.getBillable()));

        RateResolver.Resolved resolved = rates.resolve(userEmail, timer.getProjectName(), timer.getClientName());
        if (timer.getClientName() == null) {
            timer.setClientName(resolved.clientName());
        }

        RunningTimer saved = timers.save(timer);
        log.info("Timer started for {} on '{}'", userEmail, saved.getCategory());
        return TimerDTO.from(saved, resolved.rate());
    }

    @Transactional
    public ActivityEntry stop(String userEmail) {
        return stop(userEmail, null);
    }

    @Transactional
    public ActivityEntry stop(String userEmail, Instant stopAt) {
        RunningTimer timer = timers.findByUserEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Timer", "user", userEmail));

        ZoneId zone = zones.of(userEmail);
        Instant startedAt = timer.getStartedAt();
        Instant stoppedAt = Instant.now();

        if (stopAt != null && stopAt.isBefore(stoppedAt)) {
            if (!stopAt.isAfter(startedAt)) {
                throw new ConflictException("Stop time is before the timer started. Discard the timer instead.");
            }
            stoppedAt = stopAt;
        }

        // anything under a minute still counts as a minute, otherwise a mistap saves a
        // block with the same start and end time and shows up as an empty row
        long minutes = Math.max(1, Duration.between(startedAt, stoppedAt).toMinutes());

        LocalDateTime localStart = LocalDateTime.ofInstant(startedAt, zone).truncatedTo(ChronoUnit.MINUTES);
        LocalDateTime localEnd = localStart.plusMinutes(minutes);

        ActivityEntry entry = new ActivityEntry();
        entry.setCategory(timer.getCategory());
        entry.setProjectName(timer.getProjectName());
        entry.setClientName(timer.getClientName());
        entry.setDescription(timer.getDescription());
        entry.setBillable(timer.isBillable());
        entry.setEntryDate(localStart.toLocalDate());
        entry.setStartTime(TimeMath.formatTime(localStart.toLocalTime()));
        entry.setEndTime(TimeMath.formatTime(localEnd.toLocalTime()));

        ActivityEntry saved = activities.create(entry, userEmail);
        timers.delete(timer);

        log.info("Timer stopped for {}, logged {} as activity {}",
                userEmail, TimeMath.describeDuration(minutes), saved.getId());
        return saved;
    }

    @Transactional
    public boolean discard(String userEmail) {
        Optional<RunningTimer> timer = timers.findByUserEmail(userEmail);
        timer.ifPresent(t -> {
            timers.delete(t);
            log.info("Timer discarded for {}", userEmail);
        });
        return timer.isPresent();
    }

    @Transactional
    public TimerDTO update(StartTimerRequest request, String userEmail) {
        RunningTimer timer = timers.findByUserEmail(userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Timer", "user", userEmail));

        if (request.getCategory() != null && !request.getCategory().isBlank()) {
            timer.setCategory(request.getCategory().trim());
        }
        if (request.getProjectName() != null) {
            timer.setProjectName(trimOrNull(request.getProjectName()));
        }
        if (request.getClientName() != null) {
            timer.setClientName(trimOrNull(request.getClientName()));
        }
        if (request.getDescription() != null) {
            timer.setDescription(trimOrNull(request.getDescription()));
        }
        if (request.getBillable() != null) {
            timer.setBillable(request.getBillable());
        }

        RunningTimer saved = timers.save(timer);
        return TimerDTO.from(saved, rateFor(userEmail, saved));
    }

    private Double rateFor(String userEmail, RunningTimer timer) {
        if (!timer.isBillable()) return null;
        return rates.resolve(userEmail, timer.getProjectName(), timer.getClientName()).rate();
    }

    private String trimOrNull(String value) {
        if (value == null) return null;
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
