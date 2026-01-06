package com.example.backend.planning.dto;

import com.example.backend.planning.TaskStatus;
import jakarta.validation.constraints.PositiveOrZero;
import java.time.LocalDate;
import java.util.List;

/**
 * Request DTO for updating a planning task.
 * All fields are optional - only provided fields will be updated.
 */
public class UpdatePlanningTaskRequest {

    private Long parentTaskId;

    private String title;

    private String description;

    private TaskStatus status;

    private LocalDate startDate;

    private LocalDate endDate;

    @PositiveOrZero(message = "Estimated hours must be zero or positive")
    private Double estimatedHours;

    private Long assigneeId;

    private String assigneeName;

    private Integer orderIndex;

    // IDs of tasks this task depends on (replaces existing dependencies)
    private List<Long> dependsOnIds;

    // Getters and Setters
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
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public TaskStatus getStatus() {
        return status;
    }

    public void setStatus(TaskStatus status) {
        this.status = status;
    }

    public LocalDate getStartDate() {
        return startDate;
    }

    public void setStartDate(LocalDate startDate) {
        this.startDate = startDate;
    }

    public LocalDate getEndDate() {
        return endDate;
    }

    public void setEndDate(LocalDate endDate) {
        this.endDate = endDate;
    }

    public Double getEstimatedHours() {
        return estimatedHours;
    }

    public void setEstimatedHours(Double estimatedHours) {
        this.estimatedHours = estimatedHours;
    }

    public Long getAssigneeId() {
        return assigneeId;
    }

    public void setAssigneeId(Long assigneeId) {
        this.assigneeId = assigneeId;
    }

    public String getAssigneeName() {
        return assigneeName;
    }

    public void setAssigneeName(String assigneeName) {
        this.assigneeName = assigneeName;
    }

    public Integer getOrderIndex() {
        return orderIndex;
    }

    public void setOrderIndex(Integer orderIndex) {
        this.orderIndex = orderIndex;
    }

    public List<Long> getDependsOnIds() {
        return dependsOnIds;
    }

    public void setDependsOnIds(List<Long> dependsOnIds) {
        this.dependsOnIds = dependsOnIds;
    }
}
