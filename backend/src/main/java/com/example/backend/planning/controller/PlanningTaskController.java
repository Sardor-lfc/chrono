package com.example.backend.planning.controller;

import com.example.backend.planning.dto.*;
import com.example.backend.planning.service.PlanningTaskService;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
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

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping
    public ResponseEntity<List<PlanningTaskDTO>> getAllTasks(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String source) {

        String userEmail = getCurrentUserEmail();
        logger.info("Fetching tasks for user: {}", userEmail);
        List<PlanningTaskDTO> tasks = taskService.getAllTasks(userEmail, status, source);
        return ResponseEntity.ok(tasks);
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<PlanningTaskDTO>> getTasksByProject(
            @PathVariable Long projectId,
            @RequestParam(defaultValue = "false") boolean flat) {

        String userEmail = getCurrentUserEmail();
        logger.info("Fetching tasks for project: {}, user: {}", projectId, userEmail);

        List<PlanningTaskDTO> tasks = flat
                ? taskService.getTasksByProjectFlat(userEmail, projectId)
                : taskService.getTasksByProject(userEmail, projectId);

        return ResponseEntity.ok(tasks);
    }

    @GetMapping("/{taskId}")
    public ResponseEntity<PlanningTaskDTO> getTask(@PathVariable Long taskId) {
        String userEmail = getCurrentUserEmail();
        PlanningTaskDTO task = taskService.getTask(userEmail, taskId);
        return ResponseEntity.ok(task);
    }

    @PostMapping
    public ResponseEntity<PlanningTaskDTO> createTask(@Valid @RequestBody CreatePlanningTaskRequest request) {
        String userEmail = getCurrentUserEmail();
        logger.info("Creating task: {} for user: {}", request.getTitle(), userEmail);
        PlanningTaskDTO task = taskService.createTask(userEmail, request);
        return ResponseEntity.ok(task);
    }

    @PutMapping("/{taskId}")
    public ResponseEntity<PlanningTaskDTO> updateTask(
            @PathVariable Long taskId,
            @Valid @RequestBody UpdatePlanningTaskRequest request) {

        String userEmail = getCurrentUserEmail();
        PlanningTaskDTO task = taskService.updateTask(userEmail, taskId, request);
        return ResponseEntity.ok(task);
    }

    @DeleteMapping("/{taskId}")
    public ResponseEntity<Map<String, String>> deleteTask(@PathVariable Long taskId) {
        String userEmail = getCurrentUserEmail();
        taskService.deleteTask(userEmail, taskId);
        return ResponseEntity.ok(Map.of("message", "Task deleted successfully"));
    }

    @PostMapping("/{taskId}/dependencies/{dependsOnTaskId}")
    public ResponseEntity<Map<String, String>> addDependency(
            @PathVariable Long taskId,
            @PathVariable Long dependsOnTaskId) {

        String userEmail = getCurrentUserEmail();
        taskService.addDependency(userEmail, taskId, dependsOnTaskId);
        return ResponseEntity.ok(Map.of("message", "Dependency added successfully"));
    }

    @DeleteMapping("/{taskId}/dependencies/{dependsOnTaskId}")
    public ResponseEntity<Map<String, String>> removeDependency(
            @PathVariable Long taskId,
            @PathVariable Long dependsOnTaskId) {

        String userEmail = getCurrentUserEmail();
        taskService.removeDependency(userEmail, taskId, dependsOnTaskId);
        return ResponseEntity.ok(Map.of("message", "Dependency removed successfully"));
    }

    @PostMapping("/reorder")
    public ResponseEntity<Map<String, String>> reorderTasks(@Valid @RequestBody ReorderTasksRequest request) {
        String userEmail = getCurrentUserEmail();
        taskService.reorderTasks(userEmail, request);
        return ResponseEntity.ok(Map.of("message", "Tasks reordered successfully"));
    }

    @PostMapping("/{taskId}/log-time")
    public ResponseEntity<PlanningTaskDTO> logTime(
            @PathVariable Long taskId,
            @RequestBody Map<String, Double> body) {

        Double hours = body.get("hours");
        if (hours == null || hours < 0) {
            return ResponseEntity.badRequest().build();
        }

        String userEmail = getCurrentUserEmail();
        PlanningTaskDTO task = taskService.logTime(userEmail, taskId, hours);
        return ResponseEntity.ok(task);
    }
}
