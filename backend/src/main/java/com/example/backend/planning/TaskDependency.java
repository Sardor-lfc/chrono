package com.example.backend.planning;

import jakarta.persistence.*;
import java.time.LocalDateTime;

/**
 * Represents a dependency relationship between two planning tasks.
 * Uses Finish-to-Start (FS) relationship: dependentTask can't start until dependsOnTask is done.
 */
@Entity
@Table(name = "task_dependencies", indexes = {
    @Index(name = "idx_dependency_dependent", columnList = "dependent_task_id"),
    @Index(name = "idx_dependency_depends_on", columnList = "depends_on_task_id")
}, uniqueConstraints = {
    @UniqueConstraint(name = "uk_task_dependency", columnNames = {"dependent_task_id", "depends_on_task_id"})
})
public class TaskDependency {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // The task that has the dependency (must wait)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "dependent_task_id", nullable = false)
    private PlanningTask dependentTask;

    // The task that must be completed first
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "depends_on_task_id", nullable = false)
    private PlanningTask dependsOnTask;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    public TaskDependency() {
        this.createdAt = LocalDateTime.now();
    }

    public TaskDependency(PlanningTask dependentTask, PlanningTask dependsOnTask) {
        this();
        this.dependentTask = dependentTask;
        this.dependsOnTask = dependsOnTask;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public PlanningTask getDependentTask() {
        return dependentTask;
    }

    public void setDependentTask(PlanningTask dependentTask) {
        this.dependentTask = dependentTask;
    }

    public PlanningTask getDependsOnTask() {
        return dependsOnTask;
    }

    public void setDependsOnTask(PlanningTask dependsOnTask) {
        this.dependsOnTask = dependsOnTask;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}
