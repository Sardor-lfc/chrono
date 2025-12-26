package com.example.backend;

import java.time.LocalDateTime;

public class TaskEntryDTO {
    private Long id;
    private String taskName;
    private Double hoursToSpend;
    private Double budgetHours;
    private String project;
    private String team;
    private String status; // "In Progress" or "Completed"
    private String description;
    private String entryDate;  // YYYY-MM-DD format
    private String startTime;
    private String endTime;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTaskName() { return taskName; }
    public void setTaskName(String taskName) { this.taskName = taskName; }

    public Double getHoursToSpend() { return hoursToSpend; }
    public void setHoursToSpend(Double hoursToSpend) { this.hoursToSpend = hoursToSpend; }

    public Double getBudgetHours() { return budgetHours; }
    public void setBudgetHours(Double budgetHours) { this.budgetHours = budgetHours; }

    public String getProject() { return project; }
    public void setProject(String project) { this.project = project; }

    public String getTeam() { return team; }
    public void setTeam(String team) { this.team = team; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public String getEntryDate() { return entryDate; }
    public void setEntryDate(String entryDate) { this.entryDate = entryDate; }

    public String getStartTime() { return startTime; }
    public void setStartTime(String startTime) { this.startTime = startTime; }

    public String getEndTime() { return endTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }
}
