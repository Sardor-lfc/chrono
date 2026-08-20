package com.example.backend.wellness;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

// teammates arent users of the app so nothing they do ends up in activity_entries. whoever owns
// the team has to record their hours here, thats the only way we get a real score out of them.
// same "HH:mm plus a date" shape as ActivityEntry so TimeMath can handle both.
@Entity
@Table(name = "team_member_work_logs", indexes = {
    @Index(name = "idx_work_log_member", columnList = "team_member_id"),
    @Index(name = "idx_work_log_owner", columnList = "owner_email"),
    @Index(name = "idx_work_log_date", columnList = "work_date")
})
public class TeamMemberWorkLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "team_member_id", nullable = false)
    private Long teamMemberId;

    @Column(name = "owner_email", nullable = false)
    private String ownerEmail;

    @Column(name = "work_date", nullable = false)
    private LocalDate workDate;

    @Column(name = "start_time", nullable = false)
    private String startTime;

    @Column(name = "end_time", nullable = false)
    private String endTime;

    @Column(name = "project_name")
    private String projectName;

    @Column(name = "note")
    private String note;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public TeamMemberWorkLog() {
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getTeamMemberId() { return teamMemberId; }
    public void setTeamMemberId(Long teamMemberId) { this.teamMemberId = teamMemberId; }

    public String getOwnerEmail() { return ownerEmail; }
    public void setOwnerEmail(String ownerEmail) { this.ownerEmail = ownerEmail; }

    public LocalDate getWorkDate() { return workDate; }
    public void setWorkDate(LocalDate workDate) { this.workDate = workDate; }

    public String getStartTime() { return startTime; }
    public void setStartTime(String startTime) { this.startTime = startTime; }

    public String getEndTime() { return endTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }

    public String getProjectName() { return projectName; }
    public void setProjectName(String projectName) { this.projectName = projectName; }

    public String getNote() { return note; }
    public void setNote(String note) { this.note = note; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
