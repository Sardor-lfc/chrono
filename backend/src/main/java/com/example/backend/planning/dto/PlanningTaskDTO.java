package com.example.backend.planning.dto;

import com.example.backend.planning.TaskSource;
import com.example.backend.planning.TaskStatus;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

/**
 * DTO for PlanningTask responses.
 * Includes hierarchy (children) and computed rollup values.
 */
public class PlanningTaskDTO {

    private Long id;
    private Long projectId;
    private Long parentTaskId;
    private String title;
    private String description;
    private TaskStatus status;
    private LocalDate startDate;
    private LocalDate endDate;
    private Double estimatedHours;
    private Double loggedHours;
    private Long assigneeId;
    private String assigneeName;
    private Integer orderIndex;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Hierarchy
    private List<PlanningTaskDTO> children = new ArrayList<>();
    private boolean hasChildren;

    // Dependencies (IDs of tasks this task depends on)
    private List<Long> dependsOnIds = new ArrayList<>();

    // Tasks that depend on this task (read-only)
    private List<Long> dependentIds = new ArrayList<>();

    // Rollup values (computed from children)
    private Double totalEstimatedHours;
    private Double totalLoggedHours;
    private TaskStatus computedStatus;

    // Computed helpers
    private Double remainingHours;
    private boolean isAtRisk;
    private String atRiskReason;

    private String source;
    private String team;
    private String projectName;

    // Constructors
    public PlanningTaskDTO() {}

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

    public Double getLoggedHours() {
        return loggedHours;
    }

    public void setLoggedHours(Double loggedHours) {
        this.loggedHours = loggedHours;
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

    public List<PlanningTaskDTO> getChildren() {
        return children;
    }

    public void setChildren(List<PlanningTaskDTO> children) {
        this.children = children;
        this.hasChildren = children != null && !children.isEmpty();
    }

    public boolean isHasChildren() {
        return hasChildren;
    }

    public void setHasChildren(boolean hasChildren) {
        this.hasChildren = hasChildren;
    }

    public List<Long> getDependsOnIds() {
        return dependsOnIds;
    }

    public void setDependsOnIds(List<Long> dependsOnIds) {
        this.dependsOnIds = dependsOnIds;
    }

    public List<Long> getDependentIds() {
        return dependentIds;
    }

    public void setDependentIds(List<Long> dependentIds) {
        this.dependentIds = dependentIds;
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

    public Double getRemainingHours() {
        return remainingHours;
    }

    public void setRemainingHours(Double remainingHours) {
        this.remainingHours = remainingHours;
    }

    public boolean isAtRisk() {
        return isAtRisk;
    }

    public void setAtRisk(boolean atRisk) {
        isAtRisk = atRisk;
    }

    public String getAtRiskReason() {
        return atRiskReason;
    }

    public void setAtRiskReason(String atRiskReason) {
        this.atRiskReason = atRiskReason;
    }

    public String getSource() {
        return source;
    }

    public void setSource(String source) {
        this.source = source;
    }

    public String getTeam() {
        return team;
    }

    public void setTeam(String team) {
        this.team = team;
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }
}
