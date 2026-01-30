package com.example.backend.planning.controller;

import com.example.backend.planning.dto.*;
import com.example.backend.planning.service.PlanningTaskService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/planning-tasks")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class PlanningTaskController {

    private static final Logger logger = LoggerFactory.getLogger(PlanningTaskController.class);
    private final PlanningTaskService taskService;

    public PlanningTaskController(PlanningTaskService taskService) {
        this.taskService = taskService;
    }

    @GetMapping
    public ResponseEntity<List<PlanningTaskDTO>> getAllTasks(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String source) {

        logger.info("Fetching all tasks, status: {}, source: {}", status, source);
        List<PlanningTaskDTO> tasks = taskService.getAllTasks(status, source);
        return ResponseEntity.ok(tasks);
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<PlanningTaskDTO>> getTasksByProject(
            @PathVariable Long projectId,
            @RequestParam(defaultValue = "false") boolean flat) {

        logger.info("Fetching tasks for project: {}, flat: {}", projectId, flat);

        List<PlanningTaskDTO> tasks = flat
                ? taskService.getTasksByProjectFlat(projectId)
                : taskService.getTasksByProject(projectId);

        return ResponseEntity.ok(tasks);
    }

    /**
     * Get a single task by ID.
     */
    @GetMapping("/{taskId}")
    public ResponseEntity<PlanningTaskDTO> getTask(@PathVariable Long taskId) {
        logger.info("Fetching task: {}", taskId);
        PlanningTaskDTO task = taskService.getTask(taskId);
        return ResponseEntity.ok(task);
    }

    /**
     * Create a new task.
     */
    @PostMapping
    public ResponseEntity<PlanningTaskDTO> createTask(@Valid @RequestBody CreatePlanningTaskRequest request) {
        logger.info("Creating task: {} for project: {}", request.getTitle(), request.getProjectId());
        PlanningTaskDTO task = taskService.createTask(request);
        return ResponseEntity.ok(task);
    }

    /**
     * Update an existing task.
     */
    @PutMapping("/{taskId}")
    public ResponseEntity<PlanningTaskDTO> updateTask(
            @PathVariable Long taskId,
            @Valid @RequestBody UpdatePlanningTaskRequest request) {

        logger.info("Updating task: {}", taskId);
        PlanningTaskDTO task = taskService.updateTask(taskId, request);
        return ResponseEntity.ok(task);
    }

    /**
     * Delete a task.
     */
    @DeleteMapping("/{taskId}")
    public ResponseEntity<Map<String, String>> deleteTask(@PathVariable Long taskId) {
        logger.info("Deleting task: {}", taskId);
        taskService.deleteTask(taskId);
        return ResponseEntity.ok(Map.of("message", "Task deleted successfully"));
    }

    /**
     * Add a dependency between two tasks.
     * POST /api/planning-tasks/{taskId}/dependencies/{dependsOnTaskId}
     */
    @PostMapping("/{taskId}/dependencies/{dependsOnTaskId}")
    public ResponseEntity<Map<String, String>> addDependency(
            @PathVariable Long taskId,
            @PathVariable Long dependsOnTaskId) {

        logger.info("Adding dependency: {} depends on {}", taskId, dependsOnTaskId);
        taskService.addDependency(taskId, dependsOnTaskId);
        return ResponseEntity.ok(Map.of("message", "Dependency added successfully"));
    }

    /**
     * Remove a dependency between two tasks.
     * DELETE /api/planning-tasks/{taskId}/dependencies/{dependsOnTaskId}
     */
    @DeleteMapping("/{taskId}/dependencies/{dependsOnTaskId}")
    public ResponseEntity<Map<String, String>> removeDependency(
            @PathVariable Long taskId,
            @PathVariable Long dependsOnTaskId) {

        logger.info("Removing dependency: {} depends on {}", taskId, dependsOnTaskId);
        taskService.removeDependency(taskId, dependsOnTaskId);
        return ResponseEntity.ok(Map.of("message", "Dependency removed successfully"));
    }

    /**
     * Reorder tasks.
     */
    @PostMapping("/reorder")
    public ResponseEntity<Map<String, String>> reorderTasks(@Valid @RequestBody ReorderTasksRequest request) {
        logger.info("Reordering {} tasks", request.getTaskOrder().size());
        taskService.reorderTasks(request);
        return ResponseEntity.ok(Map.of("message", "Tasks reordered successfully"));
    }

    /**
     * Log time to a task.
     */
    @PostMapping("/{taskId}/log-time")
    public ResponseEntity<PlanningTaskDTO> logTime(
            @PathVariable Long taskId,
            @RequestBody Map<String, Double> body) {

        Double hours = body.get("hours");
        if (hours == null || hours < 0) {
            return ResponseEntity.badRequest().build();
        }

        logger.info("Logging {} hours to task: {}", hours, taskId);
        PlanningTaskDTO task = taskService.logTime(taskId, hours);
        return ResponseEntity.ok(task);
    }
}
