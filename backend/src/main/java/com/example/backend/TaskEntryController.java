package com.example.backend;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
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

    // Helper method to convert Entity to DTO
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
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        return dto;
    }

    // Helper method to convert DTO to Entity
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
        entity.setCreatedAt(dto.getCreatedAt());
        entity.setUpdatedAt(dto.getUpdatedAt());
        return entity;
    }

    @PostMapping
    public ResponseEntity<TaskEntryDTO> createTaskEntry(@RequestBody TaskEntryDTO entry) {
        logger.info("Received task entry:");
        logger.info("Task Name: {}", entry.getTaskName());
        logger.info("Hours to Spend: {}", entry.getHoursToSpend());
        logger.info("Budget Hours: {}", entry.getBudgetHours());
        logger.info("Project: {}", entry.getProject());
        logger.info("Team: {}", entry.getTeam());
        logger.info("Status: {}", entry.getStatus());
        logger.info("Description: {}", entry.getDescription());
        
        // Set default status if not provided
        if (entry.getStatus() == null || entry.getStatus().isEmpty()) {
            entry.setStatus("In Progress");
        }
        
        // Convert DTO to Entity and save to database
        TaskEntry entity = convertToEntity(entry);
        entity.setId(null); // Let the database generate the ID
        // Timestamps will be set automatically in the constructor
        TaskEntry savedEntity = taskEntryRepository.save(entity);
        
        // Convert back to DTO for response
        TaskEntryDTO savedDTO = convertToDTO(savedEntity);
        
        logger.info("Task entry saved with ID: {} at: {}", savedDTO.getId(), savedDTO.getCreatedAt());
        return ResponseEntity.ok(savedDTO);
    }

    @GetMapping
    public ResponseEntity<List<TaskEntryDTO>> getAllTaskEntries(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String project) {
        
        // Use the custom query method for filtering
        List<TaskEntry> entities = taskEntryRepository.findTasksWithFilters(status, project);
        List<TaskEntryDTO> dtos = entities.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
        
        logger.info("Fetching task entries with filters - Status: {}, Project: {}", status, project);
        logger.info("Returning {} filtered tasks", dtos.size());
        return ResponseEntity.ok(dtos);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskEntryDTO> updateTaskEntry(@PathVariable Long id, @RequestBody TaskEntryDTO updatedEntry) {
        logger.info("Updating task entry with ID: {}", id);
        
        Optional<TaskEntry> existingEntry = taskEntryRepository.findById(id);
        
        if (existingEntry.isPresent()) {
            TaskEntry existingEntity = existingEntry.get();
            TaskEntry entity = convertToEntity(updatedEntry);
            entity.setId(id); // Ensure the ID is set for update
            // Preserve createdAt timestamp
            entity.setCreatedAt(existingEntity.getCreatedAt());
            // Set updatedAt timestamp
            entity.setUpdatedAt(LocalDateTime.now());
            
            TaskEntry savedEntity = taskEntryRepository.save(entity);
            TaskEntryDTO savedDTO = convertToDTO(savedEntity);
            
            logger.info("Task entry updated: {} at: {}", savedDTO.getTaskName(), savedDTO.getUpdatedAt());
            return ResponseEntity.ok(savedDTO);
        } else {
            logger.info("Task entry not found with ID: {}", id);
            return ResponseEntity.notFound().build();
        }
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<TaskEntryDTO> updateTaskStatus(@PathVariable Long id, @RequestParam String status) {
        logger.info("Updating task status for ID: {} to: {}", id, status);
        
        Optional<TaskEntry> existingEntry = taskEntryRepository.findById(id);
        
        if (existingEntry.isPresent()) {
            TaskEntry entity = existingEntry.get();
            entity.setStatus(status);
            TaskEntry savedEntity = taskEntryRepository.save(entity);
            TaskEntryDTO savedDTO = convertToDTO(savedEntity);
            
            logger.info("Task status updated successfully");
            return ResponseEntity.ok(savedDTO);
        } else {
            logger.info("Task entry not found with ID: {}", id);
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTaskEntry(@PathVariable Long id) {
        logger.info("Deleting task entry with ID: {}", id);
        
        if (taskEntryRepository.existsById(id)) {
            taskEntryRepository.deleteById(id);
            logger.info("Task entry deleted successfully");
            return ResponseEntity.ok("Task entry deleted successfully");
        } else {
            logger.info("Task entry not found with ID: {}", id);
            return ResponseEntity.notFound().build();
        }
    }
}
