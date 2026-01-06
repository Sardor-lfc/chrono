package com.example.backend.planning.dto;

import jakarta.validation.constraints.NotEmpty;
import java.util.List;

/**
 * Request DTO for reordering tasks within a project or parent.
 */
public class ReorderTasksRequest {

    @NotEmpty(message = "Task order list cannot be empty")
    private List<TaskOrderItem> taskOrder;

    public List<TaskOrderItem> getTaskOrder() {
        return taskOrder;
    }

    public void setTaskOrder(List<TaskOrderItem> taskOrder) {
        this.taskOrder = taskOrder;
    }

    /**
     * Represents a single task's new position.
     */
    public static class TaskOrderItem {
        private Long taskId;
        private Integer orderIndex;

        public Long getTaskId() {
            return taskId;
        }

        public void setTaskId(Long taskId) {
            this.taskId = taskId;
        }

        public Integer getOrderIndex() {
            return orderIndex;
        }

        public void setOrderIndex(Integer orderIndex) {
            this.orderIndex = orderIndex;
        }
    }
}
