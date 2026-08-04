package com.example.backend.timer;

import java.time.Duration;
import java.time.Instant;

import jakarta.persistence.*;

// one row per user. lives on the server rather than in the browser so you can start it on
// a laptop and stop it on a phone
@Entity
@Table(name = "running_timers", uniqueConstraints = {
    @UniqueConstraint(name = "uq_running_timer_user", columnNames = "user_email")
})
public class RunningTimer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email", nullable = false)
    private String userEmail;

    @Column(name = "started_at", nullable = false)
    private Instant startedAt;

    @Column(name = "category", nullable = false)
    private String category;

    @Column(name = "project_name")
    private String projectName;

    @Column(name = "client_name")
    private String clientName;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "billable", nullable = false)
    private boolean billable = false;

    @Column(name = "last_reminder_at")
    private Instant lastReminderAt;

    public RunningTimer() {
    }

    public RunningTimer(String userEmail, String category, Instant startedAt) {
        this.userEmail = userEmail;
        this.category = category;
        this.startedAt = startedAt;
    }

    public long elapsedSeconds() {
        if (startedAt == null) return 0;
        return Math.max(0, Duration.between(startedAt, Instant.now()).getSeconds());
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public Instant getStartedAt() {
        return startedAt;
    }

    public void setStartedAt(Instant startedAt) {
        this.startedAt = startedAt;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public String getClientName() {
        return clientName;
    }

    public void setClientName(String clientName) {
        this.clientName = clientName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public boolean isBillable() {
        return billable;
    }

    public void setBillable(boolean billable) {
        this.billable = billable;
    }

    public Instant getLastReminderAt() {
        return lastReminderAt;
    }

    public void setLastReminderAt(Instant lastReminderAt) {
        this.lastReminderAt = lastReminderAt;
    }
}
