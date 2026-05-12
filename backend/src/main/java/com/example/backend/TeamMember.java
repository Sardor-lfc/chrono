package com.example.backend;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "team_members", indexes = {
    @Index(name = "idx_team_member_email", columnList = "email"),
    @Index(name = "idx_team_member_status", columnList = "status"),
    @Index(name = "idx_team_member_team", columnList = "team_of_work"),
    @Index(name = "idx_team_member_owner", columnList = "owner_email")
})
public class TeamMember {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "first_name", nullable = false)
    private String firstName;

    // dropped unique=true so two users can track the same teammate email
    @Column(name = "email", nullable = false)
    private String email;

    @Column(name = "owner_email")
    private String ownerEmail;

    @Column(name = "team_of_work", nullable = false)
    private String teamOfWork;

    @Column(name = "date_added", nullable = false)
    private LocalDateTime dateAdded;

    @Column(name = "status")
    private String status = "active";

    @Column(name = "current_task")
    private String currentTask;

    @Column(name = "hours_today")
    private Double hoursToday = 0.0;

    @Column(name = "workload")
    private Integer workload = 0;

    @Column(name = "last_seen")
    private LocalDateTime lastSeen;

    @Column(name = "avatar")
    private String avatar;

    public TeamMember() {
    }

    public TeamMember(String firstName, String email, String teamOfWork, LocalDateTime dateAdded, String status, String currentTask, Double hoursToday, Integer workload, LocalDateTime lastSeen, String avatar) {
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

    public String getOwnerEmail() { return ownerEmail; }
    public void setOwnerEmail(String ownerEmail) { this.ownerEmail = ownerEmail; }
}
