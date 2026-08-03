package com.example.backend;

import com.example.backend.time.TimeMath;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "task_entries", indexes = {
    @Index(name = "idx_task_status", columnList = "status"),
    @Index(name = "idx_task_project", columnList = "project"),
    @Index(name = "idx_task_user_email", columnList = "user_email")
})
public class TaskEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email")
    private String userEmail;

    @Column(name = "task_name")
    private String taskName;

    @Column(name = "hours_to_spend")
    private Double hoursToSpend;

    @Column(name = "budget_hours")
    private Double budgetHours;

    @Column(name = "project")
    private String project;

    @Column(name = "team")
    private String team;

    @Column(name = "status")
    private String status; // "In Progress" or "Completed"

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "entry_date")
    private LocalDate entryDate;

    @Column(name = "start_time")
    private String startTime;

    @Column(name = "end_time")
    private String endTime;

    @Column(name = "billable", nullable = false)
    private boolean billable = false;

    @Column(name = "rate_snapshot")
    private Double rateSnapshot;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public TaskEntry() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        this.entryDate = LocalDate.now();
    }

    public TaskEntry(String taskName, Double hoursToSpend, Double budgetHours, String project, String team, String status, String description) {
        this();
        this.taskName = taskName;
        this.hoursToSpend = hoursToSpend;
        this.budgetHours = budgetHours;
        this.project = project;
        this.team = team;
        this.status = status;
        this.description = description;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTaskName() {
        return taskName;
    }

    public void setTaskName(String taskName) {
        this.taskName = taskName;
    }

    public Double getHoursToSpend() {
        return hoursToSpend;
    }

    public void setHoursToSpend(Double hoursToSpend) {
        this.hoursToSpend = hoursToSpend;
    }

    public Double getBudgetHours() {
        return budgetHours;
    }

    public void setBudgetHours(Double budgetHours) {
        this.budgetHours = budgetHours;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getTeam() {
        return team;
    }

    public void setTeam(String team) {
        this.team = team;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
        this.updatedAt = LocalDateTime.now();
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

    public LocalDate getEntryDate() {
        return entryDate;
    }

    public void setEntryDate(LocalDate entryDate) {
        this.entryDate = entryDate;
    }

    public String getStartTime() {
        return startTime;
    }

    public void setStartTime(String startTime) {
        this.startTime = startTime;
    }

    public String getEndTime() {
        return endTime;
    }

    public void setEndTime(String endTime) {
        this.endTime = endTime;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public boolean isBillable() {
        return billable;
    }

    public void setBillable(boolean billable) {
        this.billable = billable;
    }

    public Double getRateSnapshot() {
        return rateSnapshot;
    }

    public void setRateSnapshot(Double rateSnapshot) {
        this.rateSnapshot = rateSnapshot;
    }

    public double durationHours() {
        return TimeMath.hoursBetween(startTime, endTime);
    }
} 