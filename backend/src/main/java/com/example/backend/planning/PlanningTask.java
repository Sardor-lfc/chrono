package com.example.backend.planning;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * Represents a planning task with hierarchy support (parent/child) and dependencies.
 * Used for project planning with task breakdowns, estimated hours, and scheduling.
 */
@Entity
@Table(name = "planning_tasks", indexes = {
    @Index(name = "idx_planning_task_project", columnList = "project_id"),
    @Index(name = "idx_planning_task_parent", columnList = "parent_task_id"),
    @Index(name = "idx_planning_task_status", columnList = "status"),
    @Index(name = "idx_planning_task_assignee", columnList = "assignee_id"),
    @Index(name = "idx_planning_task_user_email", columnList = "user_email")
})
public class PlanningTask {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email", nullable = false)
    private String userEmail;

    @Column(name = "project_id")
    private Long projectId;

    @Column(name = "parent_task_id")
    private Long parentTaskId;

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private TaskStatus status = TaskStatus.TODO;

    @Column(name = "start_date")
    private LocalDate startDate;

    @Column(name = "end_date")
    private LocalDate endDate;

    @Column(name = "estimated_hours")
    private Double estimatedHours;

    @Column(name = "logged_hours")
    private Double loggedHours = 0.0;

    @Column(name = "assignee_id")
    private Long assigneeId;

    @Column(name = "assignee_name")
    private String assigneeName;

    @Enumerated(EnumType.STRING)
    @Column(name = "source")
    private TaskSource source = TaskSource.MANUAL;

    @Column(name = "team")
    private String team;

    @Column(name = "order_index", nullable = false)
    private Integer orderIndex = 0;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    // Dependencies - tasks that must be completed before this task can start
    @OneToMany(mappedBy = "dependentTask", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<TaskDependency> dependencies = new ArrayList<>();

    // Tasks that depend on this task
    @OneToMany(mappedBy = "dependsOnTask", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.LAZY)
    private List<TaskDependency> dependents = new ArrayList<>();

    // Child tasks (subtasks)
    @Transient
    private List<PlanningTask> children = new ArrayList<>();

    // Computed fields for parent tasks (rollups)
    @Transient
    private Double totalEstimatedHours;

    @Transient
    private Double totalLoggedHours;

    @Transient
    private TaskStatus computedStatus;

    public PlanningTask() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    public PlanningTask(String title) {
        this();
        this.title = title;
    }

    public PlanningTask(Long projectId, String title) {
        this();
        this.projectId = projectId;
        this.title = title;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public Long getParentTaskId() {
        return parentTaskId;
    }

    public void setParentTaskId(Long parentTaskId) {
        this.parentTaskId = parentTaskId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
        this.updatedAt = LocalDateTime.now();
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
        this.updatedAt = LocalDateTime.now();
    }

    public TaskStatus getStatus() {
        return status;
    }

    public void setStatus(TaskStatus status) {
        this.status = status;
        this.updatedAt = LocalDateTime.now();
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
        this.updatedAt = LocalDateTime.now();
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
        this.updatedAt = LocalDateTime.now();
    }

    public Double getEstimatedHours() {
        return estimatedHours;
    }

    public void setEstimatedHours(Double estimatedHours) {
        this.estimatedHours = estimatedHours;
        this.updatedAt = LocalDateTime.now();
    }

    public Double getLoggedHours() {
        return loggedHours;
    }

    public void setLoggedHours(Double loggedHours) {
        this.loggedHours = loggedHours;
        this.updatedAt = LocalDateTime.now();
    }

    public Long getAssigneeId() {
        return assigneeId;
    }

    public void setAssigneeId(Long assigneeId) {
        this.assigneeId = assigneeId;
        this.updatedAt = LocalDateTime.now();
    }

    public String getAssigneeName() {
        return assigneeName;
    }

    public void setAssigneeName(String assigneeName) {
        this.assigneeName = assigneeName;
        this.updatedAt = LocalDateTime.now();
    }

    public TaskSource getSource() {
        return source;
    }

    public void setSource(TaskSource source) {
        this.source = source;
    }

    public String getTeam() {
        return team;
    }

    public void setTeam(String team) {
        this.team = team;
    }

    public Integer getOrderIndex() {
        return orderIndex;
    }

    public void setOrderIndex(Integer orderIndex) {
        this.orderIndex = orderIndex;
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

    public List<TaskDependency> getDependencies() {
        return dependencies;
    }

    public void setDependencies(List<TaskDependency> dependencies) {
        this.dependencies = dependencies;
    }

    public List<TaskDependency> getDependents() {
        return dependents;
    }

    public void setDependents(List<TaskDependency> dependents) {
        this.dependents = dependents;
    }

    public List<PlanningTask> getChildren() {
        return children;
    }

    public void setChildren(List<PlanningTask> children) {
        this.children = children;
    }

    public Double getTotalEstimatedHours() {
        return totalEstimatedHours;
    }

    public void setTotalEstimatedHours(Double totalEstimatedHours) {
        this.totalEstimatedHours = totalEstimatedHours;
    }

    public Double getTotalLoggedHours() {
        return totalLoggedHours;
    }

    public void setTotalLoggedHours(Double totalLoggedHours) {
        this.totalLoggedHours = totalLoggedHours;
    }

    public TaskStatus getComputedStatus() {
        return computedStatus;
    }

    public void setComputedStatus(TaskStatus computedStatus) {
        this.computedStatus = computedStatus;
    }

    // Helper to check if this task has children
    public boolean hasChildren() {
        return children != null && !children.isEmpty();
    }

    // Helper to check if this is a subtask
    public boolean isSubtask() {
        return parentTaskId != null;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    // Helper to get remaining hours
    public Double getRemainingHours() {
        Double est = estimatedHours != null ? estimatedHours : 0.0;
        Double logged = loggedHours != null ? loggedHours : 0.0;
        return Math.max(0, est - logged);
    }
}
