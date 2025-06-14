package com.example.backend;

import java.time.LocalDateTime;
import java.util.List;

public class ProjectEntry {
    private Long id;
    private String name;
    private Integer budgetHours;
    private String client;
    private List<String> tasks;
    private Double hourlyRate;
    private String team;
    private String status; // "in-progress" or "completed"
    private String lastActivity;
    private Double timeSpent; // in hours
    private Double budgetUsed; // in currency
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    // Legacy fields for backward compatibility
    private String startTime;
    private String endTime;
    private String project;
    private String description;

    public ProjectEntry() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        this.status = "in-progress";
        this.timeSpent = 0.0;
        this.budgetUsed = 0.0;
        this.lastActivity = LocalDateTime.now().toString();
    }

    public ProjectEntry(String name, Integer budgetHours, String client, List<String> tasks, 
                       Double hourlyRate, String team) {
        this();
        this.name = name;
        this.budgetHours = budgetHours;
        this.client = client;
        this.tasks = tasks;
        this.hourlyRate = hourlyRate;
        this.team = team;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Integer getBudgetHours() {
        return budgetHours;
    }

    public void setBudgetHours(Integer budgetHours) {
        this.budgetHours = budgetHours;
    }

    public String getClient() {
        return client;
    }

    public void setClient(String client) {
        this.client = client;
    }

    public List<String> getTasks() {
        return tasks;
    }

    public void setTasks(List<String> tasks) {
        this.tasks = tasks;
    }

    public Double getHourlyRate() {
        return hourlyRate;
    }

    public void setHourlyRate(Double hourlyRate) {
        this.hourlyRate = hourlyRate;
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
        this.updatedAt = LocalDateTime.now();
    }

    public String getLastActivity() {
        return lastActivity;
    }

    public void setLastActivity(String lastActivity) {
        this.lastActivity = lastActivity;
    }

    public Double getTimeSpent() {
        return timeSpent;
    }

    public void setTimeSpent(Double timeSpent) {
        this.timeSpent = timeSpent;
        this.updatedAt = LocalDateTime.now();
    }

    public Double getBudgetUsed() {
        return budgetUsed;
    }

    public void setBudgetUsed(Double budgetUsed) {
        this.budgetUsed = budgetUsed;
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

    // Legacy getters and setters for backward compatibility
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

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
