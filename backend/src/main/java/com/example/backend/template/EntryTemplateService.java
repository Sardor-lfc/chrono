package com.example.backend.template;

import java.time.DayOfWeek;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalTime;
import java.time.ZonedDateTime;
import java.util.List;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.backend.ActivityEntry;
import com.example.backend.ActivityService;
import com.example.backend.exception.BadRequestException;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.time.TimeMath;
import com.example.backend.time.UserZone;

@Service
public class EntryTemplateService {

    private static final Logger log = LoggerFactory.getLogger(EntryTemplateService.class);

    private final EntryTemplateRepository templates;
    private final ActivityService activities;
    private final UserZone zones;

    public EntryTemplateService(EntryTemplateRepository templates, ActivityService activities, UserZone zones) {
        this.templates = templates;
        this.activities = activities;
        this.zones = zones;
    }

    public List<EntryTemplate> list(String userEmail) {
        return templates.findByUserEmailOrderByNameAsc(userEmail);
    }

    @Transactional
    public EntryTemplate create(EntryTemplateRequest req, String userEmail) {
        EntryTemplate t = new EntryTemplate();
        t.setUserEmail(userEmail);
        apply(req, t);
        t.setLastGeneratedOn(zones.today(userEmail));
        return templates.save(t);
    }

    @Transactional
    public EntryTemplate update(Long id, EntryTemplateRequest req, String userEmail) {
        EntryTemplate t = find(id, userEmail);
        apply(req, t);
        return templates.save(t);
    }

    @Transactional
    public void delete(Long id, String userEmail) {
        templates.delete(find(id, userEmail));
    }

    @Transactional
    public ActivityEntry addToDay(Long id, LocalDate day, String userEmail) {
        EntryTemplate t = find(id, userEmail);
        return activities.create(toEntry(t, day != null ? day : zones.today(userEmail)), userEmail);
    }

    public int generateDue() {
        return generateDue(Instant.now());
    }

    int generateDue(Instant at) {
        int made = 0;
        for (EntryTemplate t : templates.findRepeating()) {
            ZonedDateTime now = at.atZone(zones.of(t.getUserEmail()));
            LocalDate today = now.toLocalDate();

            if (today.equals(t.getLastGeneratedOn())) continue;
            if (!t.days().contains(today.getDayOfWeek())) continue;

            LocalTime start = TimeMath.parseTime(t.getStartTime());
            LocalTime end = TimeMath.parseTime(t.getEndTime());
            if (start == null || end == null) continue;
            LocalTime readyAt = end.isAfter(start) ? end : start;
            if (now.toLocalTime().isBefore(readyAt)) continue;

            try {
                activities.create(toEntry(t, today), t.getUserEmail());
                made++;
            } catch (Exception err) {
                log.warn("Could not create recurring entry from template {}: {}", t.getId(), err.getMessage());
            }
            t.setLastGeneratedOn(today);
            templates.save(t);
        }
        return made;
    }

    private EntryTemplate find(Long id, String userEmail) {
        return templates.findByIdAndUserEmail(id, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Template", "id", id));
    }

    private ActivityEntry toEntry(EntryTemplate t, LocalDate day) {
        ActivityEntry entry = new ActivityEntry(t.getStartTime(), t.getEndTime(), t.getCategory());
        entry.setEntryDate(day);
        entry.setProjectName(t.getProjectName());
        entry.setClientName(t.getClientName());
        entry.setDescription(t.getDescription());
        entry.setBillable(t.isBillable());
        return entry;
    }

    private void apply(EntryTemplateRequest req, EntryTemplate t) {
        String name = blankToNull(req.getName());
        String category = blankToNull(req.getCategory());
        if (category == null) throw new BadRequestException("category", "Pick what this entry is for");
        if (TimeMath.parseTime(req.getStartTime()) == null || TimeMath.parseTime(req.getEndTime()) == null) {
            throw new BadRequestException("startTime", "Start and end time are required, like 09:15");
        }

        t.setName(name != null ? name : category);
        t.setCategory(category);
        t.setProjectName(blankToNull(req.getProjectName()));
        t.setClientName(blankToNull(req.getClientName()));
        t.setDescription(blankToNull(req.getDescription()));
        t.setBillable(Boolean.TRUE.equals(req.getBillable()));
        t.setStartTime(TimeMath.formatTime(TimeMath.parseTime(req.getStartTime())));
        t.setEndTime(TimeMath.formatTime(TimeMath.parseTime(req.getEndTime())));
        t.setRepeatDays(parseDays(req.getRepeatDays()));
    }

    private String parseDays(List<String> days) {
        if (days == null || days.isEmpty()) return null;
        try {
            return days.stream()
                    .map(d -> DayOfWeek.valueOf(d.trim().toUpperCase()))
                    .distinct()
                    .sorted()
                    .map(Enum::name)
                    .collect(Collectors.joining(","));
        } catch (IllegalArgumentException err) {
            throw new BadRequestException("repeatDays", "Days must be like MONDAY, TUESDAY");
        }
    }

    private String blankToNull(String s) {
        return s == null || s.isBlank() ? null : s.trim();
    }
}
