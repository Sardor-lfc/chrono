package com.example.backend;

import com.example.backend.exception.ResourceNotFoundException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class TaskEntryController {

    private static final Logger logger = LoggerFactory.getLogger(TaskEntryController.class);

    private final TaskEntryRepository taskEntryRepository;

    public TaskEntryController(TaskEntryRepository taskEntryRepository) {
        this.taskEntryRepository = taskEntryRepository;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    private TaskEntryDTO convertToDTO(TaskEntry entity) {
        TaskEntryDTO dto = new TaskEntryDTO();
        dto.setId(entity.getId());
        dto.setTaskName(entity.getTaskName());
        dto.setHoursToSpend(entity.getHoursToSpend());
        dto.setBudgetHours(entity.getBudgetHours());
        dto.setProject(entity.getProject());
        dto.setTeam(entity.getTeam());
        dto.setStatus(entity.getStatus());
        dto.setDescription(entity.getDescription());
        dto.setStartTime(entity.getStartTime());
        dto.setEndTime(entity.getEndTime());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        if (entity.getEntryDate() != null) {
            dto.setEntryDate(entity.getEntryDate().toString());
        }
        return dto;
    }

    private TaskEntry convertToEntity(TaskEntryDTO dto) {
        TaskEntry entity = new TaskEntry();
        entity.setId(dto.getId());
        entity.setTaskName(dto.getTaskName());
        entity.setHoursToSpend(dto.getHoursToSpend());
        entity.setBudgetHours(dto.getBudgetHours());
        entity.setProject(dto.getProject());
        entity.setTeam(dto.getTeam());
        entity.setStatus(dto.getStatus());
        entity.setDescription(dto.getDescription());
        entity.setStartTime(dto.getStartTime());
        entity.setEndTime(dto.getEndTime());
        if (dto.getEntryDate() != null && !dto.getEntryDate().isEmpty()) {
            entity.setEntryDate(LocalDate.parse(dto.getEntryDate()));
        }
        entity.setCreatedAt(dto.getCreatedAt());
        entity.setUpdatedAt(dto.getUpdatedAt());
        return entity;
    }

    @PostMapping
    public ResponseEntity<TaskEntryDTO> createTaskEntry(@RequestBody TaskEntryDTO entry) {
        String userEmail = getCurrentUserEmail();
        logger.info("Creating task for user: {}", userEmail);

        if (entry.getStatus() == null || entry.getStatus().isEmpty()) {
            entry.setStatus("In Progress");
        }

        TaskEntry entity = convertToEntity(entry);
        entity.setId(null);
        entity.setUserEmail(userEmail);

        TaskEntry savedEntity = taskEntryRepository.save(entity);
        TaskEntryDTO savedDTO = convertToDTO(savedEntity);

        logger.info("Task saved with ID: {}", savedDTO.getId());
        return ResponseEntity.ok(savedDTO);
    }

    @GetMapping
    public ResponseEntity<List<TaskEntryDTO>> getAllTaskEntries(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String project) {

        String userEmail = getCurrentUserEmail();
        List<TaskEntry> entities = taskEntryRepository.findTasksWithFilters(userEmail, status, project);

        List<TaskEntryDTO> dtos = entities.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        logger.info("Returning {} tasks for user: {}", dtos.size(), userEmail);
        return ResponseEntity.ok(dtos);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskEntryDTO> updateTaskEntry(@PathVariable Long id, @RequestBody TaskEntryDTO updatedEntry) {
        String userEmail = getCurrentUserEmail();

        TaskEntry existingEntity = taskEntryRepository.findByIdAndUserEmail(id, userEmail)
            .orElse(null);

        if (existingEntity == null) {
            return ResponseEntity.notFound().build();
        }

        TaskEntry entity = convertToEntity(updatedEntry);
        entity.setId(id);
        entity.setUserEmail(userEmail);
        entity.setCreatedAt(existingEntity.getCreatedAt());
        entity.setUpdatedAt(LocalDateTime.now());

        TaskEntry savedEntity = taskEntryRepository.save(entity);
        TaskEntryDTO savedDTO = convertToDTO(savedEntity);

        logger.info("Task updated: {}", savedDTO.getTaskName());
        return ResponseEntity.ok(savedDTO);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<TaskEntryDTO> updateTaskStatus(@PathVariable Long id, @RequestParam String status) {
        String userEmail = getCurrentUserEmail();

        TaskEntry entity = taskEntryRepository.findByIdAndUserEmail(id, userEmail)
            .orElse(null);

        if (entity == null) {
            return ResponseEntity.notFound().build();
        }

        entity.setStatus(status);
        entity.setUpdatedAt(LocalDateTime.now());
        TaskEntry savedEntity = taskEntryRepository.save(entity);
        TaskEntryDTO savedDTO = convertToDTO(savedEntity);

        logger.info("Task status updated for ID: {}", id);
        return ResponseEntity.ok(savedDTO);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteTaskEntry(@PathVariable Long id) {
        String userEmail = getCurrentUserEmail();

        if (!taskEntryRepository.existsByIdAndUserEmail(id, userEmail)) {
            return ResponseEntity.notFound().build();
        }

        taskEntryRepository.deleteById(id);
        logger.info("Task deleted: {}", id);
        return ResponseEntity.ok(Map.of("message", "Task deleted successfully"));
    }
}
