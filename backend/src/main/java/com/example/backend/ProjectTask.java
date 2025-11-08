package com.example.backend;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Represents a task associated with a project.
 * This replaces the old CSV string storage approach with a proper database relationship.
 */
@Entity
@Table(name = "project_tasks")
public class ProjectTask {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Task name
    @Column(name = "task_name", nullable = false)
    private String taskName;

    // Link back to the project that owns this task
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "project_id", nullable = false)
    private ProjectEntry project;

    // Optional: order of tasks in the project
    @Column(name = "task_order")
    private Integer taskOrder;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // Constructors
    public ProjectTask() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    public ProjectTask(String taskName, ProjectEntry project) {
        this();
        this.taskName = taskName;
        this.project = project;
    }

    public ProjectTask(String taskName, ProjectEntry project, Integer taskOrder) {
        this();
        this.taskName = taskName;
        this.project = project;
        this.taskOrder = taskOrder;
    }

    // Getters and Setters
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
        this.updatedAt = LocalDateTime.now();
    }

    public ProjectEntry getProject() {
        return project;
    }

    public void setProject(ProjectEntry project) {
        this.project = project;
    }

    public Integer getTaskOrder() {
        return taskOrder;
    }

    public void setTaskOrder(Integer taskOrder) {
        this.taskOrder = taskOrder;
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
}
