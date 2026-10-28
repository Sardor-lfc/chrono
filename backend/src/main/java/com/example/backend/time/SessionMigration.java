package com.example.backend.time;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.example.backend.ActivityEntry;
import com.example.backend.ActivityEntryRepository;
import com.example.backend.Session;
import com.example.backend.SessionRepository;

@Component
public class SessionMigration implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(SessionMigration.class);

    private final SessionRepository sessions;
    private final ActivityEntryRepository activities;
    private final UserZone zones;

    public SessionMigration(SessionRepository sessions, ActivityEntryRepository activities, UserZone zones) {
        this.sessions = sessions;
        this.activities = activities;
        this.zones = zones;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        List<Session> old = sessions.findAll();
        if (old.isEmpty()) return;

        List<ActivityEntry> moved = new ArrayList<>();
        List<Session> done = new ArrayList<>();

        for (Session s : old) {
            if (TimeMath.parseTime(s.getStartTime()) == null || TimeMath.parseTime(s.getEndTime()) == null) {
                log.warn("Session {} has no usable start/end time, leaving it in place", s.getId());
                continue;
            }
            moved.add(toActivity(s));
            done.add(s);
        }

        activities.saveAll(moved);
        sessions.deleteAll(done);
        log.info("Moved {} sessions into activity entries", moved.size());
    }

    private ActivityEntry toActivity(Session s) {
        ActivityEntry entry = new ActivityEntry();
        entry.setUserEmail(s.getUserEmail());
        entry.setCategory(s.getType() == null || s.getType().isBlank() ? "Session" : s.getType().trim());
        entry.setStartTime(s.getStartTime());
        entry.setEndTime(s.getEndTime());

        LocalDate date = s.getEntryDate();
        if (date == null && s.getCreatedAt() != null) date = s.getCreatedAt().toLocalDate();
        if (date == null) date = zones.today(s.getUserEmail());
        entry.setEntryDate(date);

        if (s.getCreatedAt() != null) entry.setCreatedAt(s.getCreatedAt());
        entry.syncInstants(zones.of(s.getUserEmail()));
        return entry;
    }
}
