package com.example.backend;

import java.time.LocalDateTime;
import java.util.List;

public class ProjectDTO {
    private Long id;
    private String name;
    private Integer budgetHours;
    private String client;
    private List<String> tasks; // Frontend expects List<String>
    private Double hourlyRate;
    private String team;
    private String status;
    private String lastActivity;
    private Double timeSpent;
    private Double budgetUsed;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // time tracking fields for calendar display
    private String entryDate;  // YYYY-MM-DD format
    private String startTime;
    private String endTime;
    private String description;

    // Constructors
    public ProjectDTO() {}

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Integer getBudgetHours() { return budgetHours; }
    public void setBudgetHours(Integer budgetHours) { this.budgetHours = budgetHours; }

    public String getClient() { return client; }
    public void setClient(String client) { this.client = client; }

    public List<String> getTasks() { return tasks; }
    public void setTasks(List<String> tasks) { this.tasks = tasks; }

    public Double getHourlyRate() { return hourlyRate; }
    public void setHourlyRate(Double hourlyRate) { this.hourlyRate = hourlyRate; }

    public String getTeam() { return team; }
    public void setTeam(String team) { this.team = team; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getLastActivity() { return lastActivity; }
    public void setLastActivity(String lastActivity) { this.lastActivity = lastActivity; }

    public Double getTimeSpent() { return timeSpent; }
    public void setTimeSpent(Double timeSpent) { this.timeSpent = timeSpent; }

    public Double getBudgetUsed() { return budgetUsed; }
    public void setBudgetUsed(Double budgetUsed) { this.budgetUsed = budgetUsed; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public String getStartTime() { return startTime; }
    public void setStartTime(String startTime) { this.startTime = startTime; }

    public String getEndTime() { return endTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getEntryDate() { return entryDate; }
    public void setEntryDate(String entryDate) { this.entryDate = entryDate; }
}
