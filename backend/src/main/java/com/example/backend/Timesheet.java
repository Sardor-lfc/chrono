package com.example.backend;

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
public class Timesheet {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "week", nullable = false)
    private String week; // e.g., "Jan 8-14, 2024"

    @Column(name = "project_id", nullable = false)
    private Long projectId;

    @Column(name = "project_name", nullable = false)
    private String projectName;

    @Column(name = "total_hours", nullable = false)
    private Double totalHours;

    @Column(name = "hourly_rate", nullable = false)
    private Double hourlyRate;

    @Column(name = "status", nullable = false)
    private String status; // 'pending', 'approved', 'rejected'

    @Column(name = "submitted_by", nullable = false)
    private String submittedBy;

    @OneToMany(mappedBy = "timesheet", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<TimesheetEntry> entries = new ArrayList<>();

    @OneToMany(mappedBy = "timesheet", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<TimesheetComment> comments = new ArrayList<>();

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Constructors
    public Timesheet() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        this.status = "pending";
    }

    public Timesheet(String week, Long projectId, String projectName, Double totalHours,
                     Double hourlyRate, String submittedBy) {
        this();
        this.week = week;
        this.projectId = projectId;
        this.projectName = projectName;
        this.totalHours = totalHours;
        this.hourlyRate = hourlyRate;
        this.submittedBy = submittedBy;
    }

    // Helper methods for managing entries
    public void addEntry(TimesheetEntry entry) {
        entries.add(entry);
        entry.setTimesheet(this);
    }

    public void removeEntry(TimesheetEntry entry) {
        entries.remove(entry);
        entry.setTimesheet(null);
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getWeek() {
        return week;
    }

    public void setWeek(String week) {
        this.week = week;
        this.updatedAt = LocalDateTime.now();
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
        this.updatedAt = LocalDateTime.now();
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
        this.updatedAt = LocalDateTime.now();
    }

    public Double getTotalHours() {
        return totalHours;
    }

    public void setTotalHours(Double totalHours) {
        this.totalHours = totalHours;
        this.updatedAt = LocalDateTime.now();
    }

    public Double getHourlyRate() {
        return hourlyRate;
    }

    public void setHourlyRate(Double hourlyRate) {
        this.hourlyRate = hourlyRate;
        this.updatedAt = LocalDateTime.now();
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
        this.updatedAt = LocalDateTime.now();
    }

    public String getSubmittedBy() {
        return submittedBy;
    }

    public void setSubmittedBy(String submittedBy) {
        this.submittedBy = submittedBy;
        this.updatedAt = LocalDateTime.now();
    }

    public List<TimesheetEntry> getEntries() {
        return entries;
    }

    public void setEntries(List<TimesheetEntry> entries) {
        this.entries = entries;
    }

    public List<TimesheetComment> getComments() {
        return comments;
    }

    public void setComments(List<TimesheetComment> comments) {
        this.comments = comments;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
