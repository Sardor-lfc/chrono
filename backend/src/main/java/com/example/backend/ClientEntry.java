package com.example.backend;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "client_entries", indexes = {
    @Index(name = "idx_client_status", columnList = "status"),
    @Index(name = "idx_client_name", columnList = "client_name"),
    @Index(name = "idx_client_created_at", columnList = "created_at"),
    @Index(name = "idx_client_user_email", columnList = "user_email")
})
public class ClientEntry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email", nullable = false)
    private String userEmail;

    @Column(name = "client_name")
    private String clientName;

    @Column(name = "max_hours")
    private Integer maxHours;

    @Column(name = "hourly_rate")
    private Double hourlyRate;

    @Column(name = "projects", columnDefinition = "TEXT")
    private String projects; // Store as comma-separated string

    @Column(name = "team")
    private String team;

    @Column(name = "status")
    private String status = "active";

    @Column(name = "start_time")
    private String startTime;

    @Column(name = "end_time")
    private String endTime;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "entry_date")
    private LocalDate entryDate;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // No-argument constructor (required by JPA)
    public ClientEntry() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        this.entryDate = LocalDate.now();
    }

    // All-arguments constructor
    public ClientEntry(String clientName, Integer maxHours, Double hourlyRate, String projects, String team, String status, String startTime, String endTime, String description) {
        this();
        this.clientName = clientName;
        this.maxHours = maxHours;
        this.hourlyRate = hourlyRate;
        this.projects = projects;
        this.team = team;
        this.status = status;
        this.startTime = startTime;
        this.endTime = endTime;
        this.description = description;
    }

    // Getters and setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getClientName() {
        return clientName;
    }

    public void setClientName(String clientName) {
        this.clientName = clientName;
    }

    public Integer getMaxHours() {
        return maxHours;
    }

    public void setMaxHours(Integer maxHours) {
        this.maxHours = maxHours;
    }

    public Double getHourlyRate() {
        return hourlyRate;
    }

    public void setHourlyRate(Double hourlyRate) {
        this.hourlyRate = hourlyRate;
    }

    public String getProjects() {
        return projects;
    }

    public void setProjects(String projects) {
        this.projects = projects;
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

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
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

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }
} 