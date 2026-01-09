package com.example.backend.milestone;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

// milestone linked to a project with deadline tracking
@Entity
@Table(name = "milestones", indexes = {
    @Index(name = "idx_milestone_project", columnList = "project_id"),
    @Index(name = "idx_milestone_status", columnList = "status"),
    @Index(name = "idx_milestone_due_date", columnList = "due_date")
})
public class Milestone {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "project_id", nullable = false)
    private Long projectId;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MilestoneStatus status = MilestoneStatus.UPCOMING;

    @Column(name = "due_date", nullable = false)
    private LocalDate dueDate;

    @Column(name = "completed_date")
    private LocalDate completedDate;

    @Column(name = "order_index", nullable = false)
    private Integer orderIndex = 0;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    public Milestone() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    public Milestone(Long projectId, String title, LocalDate dueDate) {
        this();
        this.projectId = projectId;
        this.title = title;
        this.dueDate = dueDate;
    }

    // recalculates status based on completion and due date
    public void updateStatusFromDates() {
        if (completedDate != null) {
            status = MilestoneStatus.COMPLETED;
        } else if (dueDate != null && LocalDate.now().isAfter(dueDate)) {
            status = MilestoneStatus.OVERDUE;
        } else if (dueDate != null && LocalDate.now().equals(dueDate)) {
            status = MilestoneStatus.PENDING;
        }
    }

    public boolean isOverdue() {
        return status != MilestoneStatus.COMPLETED
            && dueDate != null
            && LocalDate.now().isAfter(dueDate);
    }

    public long getDaysUntilDue() {
        if (dueDate == null) return 0;
        return java.time.temporal.ChronoUnit.DAYS.between(LocalDate.now(), dueDate);
    }

    // getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getProjectId() { return projectId; }
    public void setProjectId(Long projectId) { this.projectId = projectId; }

    public String getTitle() { return title; }
    public void setTitle(String title) {
        this.title = title;
        this.updatedAt = LocalDateTime.now();
    }

    public String getDescription() { return description; }
    public void setDescription(String description) {
        this.description = description;
        this.updatedAt = LocalDateTime.now();
    }

    public MilestoneStatus getStatus() { return status; }
    public void setStatus(MilestoneStatus status) {
        this.status = status;
        this.updatedAt = LocalDateTime.now();
    }

    public LocalDate getDueDate() { return dueDate; }
    public void setDueDate(LocalDate dueDate) {
        this.dueDate = dueDate;
        this.updatedAt = LocalDateTime.now();
    }

    public LocalDate getCompletedDate() { return completedDate; }
    public void setCompletedDate(LocalDate completedDate) {
        this.completedDate = completedDate;
        if (completedDate != null) {
            this.status = MilestoneStatus.COMPLETED;
        }
        this.updatedAt = LocalDateTime.now();
    }

    public Integer getOrderIndex() { return orderIndex; }
    public void setOrderIndex(Integer orderIndex) { this.orderIndex = orderIndex; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
