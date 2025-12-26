package com.example.backend;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/activities")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}") // allow requests from Next.js dev server
public class ActivityController {

    private static final Logger logger = LoggerFactory.getLogger(ActivityController.class);
    private final ActivityEntryRepository activityEntryRepository;

    public ActivityController(ActivityEntryRepository activityEntryRepository) {
        this.activityEntryRepository = activityEntryRepository;
    }

    // Helper method to convert Entity to DTO (for sending to frontend)
    private ActivityDTO convertToDTO(ActivityEntry entity) {
        ActivityDTO dto = new ActivityDTO();
        dto.setId(entity.getId());
        dto.setStartTime(entity.getStartTime());
        dto.setEndTime(entity.getEndTime());
        dto.setCategory(entity.getCategory());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        // convert LocalDate to String for frontend
        if (entity.getEntryDate() != null) {
            dto.setEntryDate(entity.getEntryDate().toString());
        }
        return dto;
    }

    // Helper method to convert DTO to Entity (for saving to database)
    private ActivityEntry convertToEntity(ActivityDTO dto) {
        ActivityEntry entity = new ActivityEntry();
        entity.setId(dto.getId());
        entity.setStartTime(dto.getStartTime());
        entity.setEndTime(dto.getEndTime());
        entity.setCategory(dto.getCategory());
        // convert String to LocalDate for database
        if (dto.getEntryDate() != null && !dto.getEntryDate().isEmpty()) {
            entity.setEntryDate(LocalDate.parse(dto.getEntryDate()));
        }
        if (dto.getCreatedAt() != null) {
            entity.setCreatedAt(dto.getCreatedAt());
        }
        if (dto.getUpdatedAt() != null) {
            entity.setUpdatedAt(dto.getUpdatedAt());
        }
        return entity;
    }

    @PostMapping
    public ResponseEntity<ActivityDTO> createActivity(@RequestBody ActivityDTO activity) {
        logger.info("Received activity:");
        logger.info("Start Time: {}", activity.getStartTime());
        logger.info("End Time: {}", activity.getEndTime());
        logger.info("Category: {}", activity.getCategory());

        // Convert DTO to Entity and save to database
        ActivityEntry entity = convertToEntity(activity);
        entity.setId(null); // Let database generate ID
        
        // Ensure timestamps are set
        LocalDateTime now = LocalDateTime.now();
        entity.setCreatedAt(now);
        entity.setUpdatedAt(now);
        
        ActivityEntry savedEntity = activityEntryRepository.save(entity);
        
        // Convert saved Entity back to DTO for response
        ActivityDTO savedDTO = convertToDTO(savedEntity);
        
        logger.info("Activity saved with ID: {} at {}", savedDTO.getId(), savedDTO.getCreatedAt());
        return ResponseEntity.ok(savedDTO);
    }

    @GetMapping
    public ResponseEntity<List<ActivityDTO>> getAllActivities(
            @RequestParam(required = false) String category) {
        
        // Use repository method for database-level filtering
        List<ActivityEntry> entities;
        if (category != null && !category.isEmpty() && !category.equals("all")) {
            entities = activityEntryRepository.findByCategory(category);
        } else {
            entities = activityEntryRepository.findAllByOrderByCreatedAtDesc();
        }
        
        // Convert all entities to DTOs for frontend
        List<ActivityDTO> dtos = entities.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());
        
        logger.info("Fetching filtered activities. Count: {}", dtos.size());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/categories")
    public ResponseEntity<List<String>> getAllCategories() {
        List<String> categories = activityEntryRepository.findDistinctCategories();
        
        logger.info("Fetching unique categories. Count: {}", categories.size());
        return ResponseEntity.ok(categories);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ActivityDTO> updateActivity(@PathVariable Long id, @RequestBody ActivityDTO updatedActivity) {
        logger.info("Updating activity with ID: {}", id);
        
        Optional<ActivityEntry> existingEntry = activityEntryRepository.findById(id);
        
        if (existingEntry.isPresent()) {
            // Convert DTO to Entity for database
            ActivityEntry entity = convertToEntity(updatedActivity);
            entity.setId(id); // Ensure ID is preserved
            
            // Preserve original creation timestamp
            entity.setCreatedAt(existingEntry.get().getCreatedAt());
            entity.setUpdatedAt(LocalDateTime.now());
            
            ActivityEntry savedEntity = activityEntryRepository.save(entity);
            
            // Convert saved Entity back to DTO for response
            ActivityDTO savedDTO = convertToDTO(savedEntity);
            
            logger.info("Activity updated: {} at {}", savedDTO.getCategory(), savedDTO.getUpdatedAt());
            return ResponseEntity.ok(savedDTO);
        } else {
            logger.info("Activity not found with ID: {}", id);
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteActivity(@PathVariable Long id) {
        logger.info("Deleting activity with ID: {}", id);
        
        if (activityEntryRepository.existsById(id)) {
            activityEntryRepository.deleteById(id);
            logger.info("Activity deleted successfully");
            return ResponseEntity.ok("Activity deleted successfully");
        } else {
            logger.info("Activity not found with ID: {}", id);
            return ResponseEntity.notFound().build();
        }
    }
}