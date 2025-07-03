package com.example.backend;

import java.time.LocalDateTime;

public class TeamMemberDTO {
    private Long id;
    private String firstName;
    private String email;
    private String teamOfWork;
    private LocalDateTime dateAdded;
    private String status = "active";
    private String currentTask;
    private Double hoursToday = 0.0;
    private Integer workload = 0;
    private LocalDateTime lastSeen;
    private String avatar;

    public TeamMemberDTO() {
    }

    public TeamMemberDTO(Long id, String firstName, String email, String teamOfWork, LocalDateTime dateAdded, String status, String currentTask, Double hoursToday, Integer workload, LocalDateTime lastSeen, String avatar) {
        this.id = id;
        this.firstName = firstName;
        this.email = email;
        this.teamOfWork = teamOfWork;
        this.dateAdded = dateAdded;
        this.status = status;
        this.currentTask = currentTask;
        this.hoursToday = hoursToday;
        this.workload = workload;
        this.lastSeen = lastSeen;
        this.avatar = avatar;
    }

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getTeamOfWork() { return teamOfWork; }
    public void setTeamOfWork(String teamOfWork) { this.teamOfWork = teamOfWork; }

    public LocalDateTime getDateAdded() { return dateAdded; }
    public void setDateAdded(LocalDateTime dateAdded) { this.dateAdded = dateAdded; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getCurrentTask() { return currentTask; }
    public void setCurrentTask(String currentTask) { this.currentTask = currentTask; }

    public Double getHoursToday() { return hoursToday; }
    public void setHoursToday(Double hoursToday) { this.hoursToday = hoursToday; }

    public Integer getWorkload() { return workload; }
    public void setWorkload(Integer workload) { this.workload = workload; }

    public LocalDateTime getLastSeen() { return lastSeen; }
    public void setLastSeen(LocalDateTime lastSeen) { this.lastSeen = lastSeen; }

    public String getAvatar() { return avatar; }
    public void setAvatar(String avatar) { this.avatar = avatar; }
} 