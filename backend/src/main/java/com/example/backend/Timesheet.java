package com.example.backend;

import com.example.backend.notification.Commentable;
import jakarta.persistence.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "timesheets", indexes = {
    @Index(name = "idx_timesheet_status", columnList = "status"),
    @Index(name = "idx_timesheet_project", columnList = "project_id"),
    @Index(name = "idx_timesheet_submitted_by", columnList = "submitted_by")
})
public class Timesheet implements Commentable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "week", nullable = false)
    private String week;

    @Column(name = "project_id", nullable = false)
    private Long projectId;

    @Column(name = "project_name", nullable = false)
    private String projectName;

    @Column(name = "total_hours", nullable = false)
    private Double totalHours;

    @Column(name = "hourly_rate", nullable = false)
    private Double hourlyRate;

    @Convert(converter = TimesheetStatusConverter.class)
    @Column(name = "status", nullable = false)
    private TimesheetStatus status = TimesheetStatus.PENDING;

    @Column(name = "submitted_by", nullable = false)
    private String submittedBy;

    @OneToMany(mappedBy = "timesheet", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<TimesheetEntry> entries = new ArrayList<>();

    @OneToMany(mappedBy = "timesheet", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<TimesheetComment> comments = new ArrayList<>();

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    public Timesheet() {
    }

    public Timesheet(String week, Long projectId, String projectName, Double totalHours,
                     Double hourlyRate, String submittedBy) {
        this.week = week;
        this.projectId = projectId;
        this.projectName = projectName;
        this.totalHours = totalHours;
        this.hourlyRate = hourlyRate;
        this.submittedBy = submittedBy;
    }

    @PrePersist
    void onPersist() {
        LocalDateTime now = LocalDateTime.now();
        if (createdAt == null) createdAt = now;
        if (updatedAt == null) updatedAt = now;
        if (status == null) status = TimesheetStatus.PENDING;
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public void approve() {
        transitionTo(TimesheetStatus.APPROVED);
    }

    public void reject() {
        transitionTo(TimesheetStatus.REJECTED);
    }

    private void transitionTo(TimesheetStatus next) {
        if (!status.canTransitionTo(next)) {
            throw new IllegalStateException("cannot move timesheet " + id + " from " + status + " to " + next);
        }
        this.status = next;
    }

    public void addEntry(TimesheetEntry entry) {
        entries.add(entry);
        entry.setTimesheet(this);
    }

    public void removeEntry(TimesheetEntry entry) {
        entries.remove(entry);
        entry.setTimesheet(null);
    }

    @Override
    public String entityType() {
        return "timesheet";
    }

    @Override
    public Long entityId() {
        return id;
    }

    @Override
    public String displayLabel() {
        return "Timesheet #" + id;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getWeek() { return week; }
    public void setWeek(String week) { this.week = week; }

    public Long getProjectId() { return projectId; }
    public void setProjectId(Long projectId) { this.projectId = projectId; }

    public String getProjectName() { return projectName; }
    public void setProjectName(String projectName) { this.projectName = projectName; }

    public Double getTotalHours() { return totalHours; }
    public void setTotalHours(Double totalHours) { this.totalHours = totalHours; }

    public Double getHourlyRate() { return hourlyRate; }
    public void setHourlyRate(Double hourlyRate) { this.hourlyRate = hourlyRate; }

    public TimesheetStatus getStatus() { return status; }

    public String getSubmittedBy() { return submittedBy; }
    public void setSubmittedBy(String submittedBy) { this.submittedBy = submittedBy; }

    public List<TimesheetEntry> getEntries() { return entries; }
    public void setEntries(List<TimesheetEntry> entries) { this.entries = entries; }

    public List<TimesheetComment> getComments() { return comments; }
    public void setComments(List<TimesheetComment> comments) { this.comments = comments; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
}
