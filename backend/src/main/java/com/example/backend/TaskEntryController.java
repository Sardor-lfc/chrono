package com.example.backend;

import com.example.backend.exception.ResourceNotFoundException;
import com.example.demo.config.CurrentUser;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/tasks")
public class TaskEntryController {

    private static final Logger logger = LoggerFactory.getLogger(TaskEntryController.class);

    private final TaskEntryService tasks;
    private final TaskEntryMapper mapper;
    private final CurrentUser currentUser;

    public TaskEntryController(TaskEntryService tasks, TaskEntryMapper mapper, CurrentUser currentUser) {
        this.tasks = tasks;
        this.mapper = mapper;
        this.currentUser = currentUser;
    }

    @PostMapping
    public ResponseEntity<TaskEntryDTO> createTaskEntry(@RequestBody TaskEntryDTO entry) {
        String userEmail = currentUser.email();
        logger.info("Creating task for user: {}", userEmail);
        TaskEntry saved = tasks.create(mapper.toEntity(entry), userEmail);
        logger.info("Task saved with ID: {}", saved.getId());
        return ResponseEntity.ok(mapper.toDto(saved));
    }

    @GetMapping
    public ResponseEntity<List<TaskEntryDTO>> getAllTaskEntries(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String project) {

        String userEmail = currentUser.email();
        List<TaskEntryDTO> dtos = tasks.list(userEmail, status, project).stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());

        logger.info("Returning {} tasks for user: {}", dtos.size(), userEmail);
        return ResponseEntity.ok(dtos);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskEntryDTO> updateTaskEntry(@PathVariable Long id, @RequestBody TaskEntryDTO updatedEntry) {
        TaskEntry saved = tasks.update(id, mapper.toEntity(updatedEntry), currentUser.email());
        logger.info("Task updated: {}", saved.getTaskName());
        return ResponseEntity.ok(mapper.toDto(saved));
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<TaskEntryDTO> updateTaskStatus(@PathVariable Long id, @RequestParam String status) {
        TaskEntry saved = tasks.changeStatus(id, status, currentUser.email())
            .orElseThrow(() -> new ResourceNotFoundException("Task", "id", id));
        logger.info("Task status updated for ID: {}", id);
        return ResponseEntity.ok(mapper.toDto(saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteTaskEntry(@PathVariable Long id) {
        if (!tasks.delete(id, currentUser.email())) {
            return ResponseEntity.notFound().build();
        }
        logger.info("Task deleted: {}", id);
        return ResponseEntity.ok(Map.of("message", "Task deleted successfully"));
    }
}
