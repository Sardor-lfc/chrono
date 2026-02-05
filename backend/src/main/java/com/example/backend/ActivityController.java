package com.example.backend;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/activities")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class ActivityController {

    private static final Logger logger = LoggerFactory.getLogger(ActivityController.class);
    private final ActivityEntryRepository activityEntryRepository;

    public ActivityController(ActivityEntryRepository activityEntryRepository) {
        this.activityEntryRepository = activityEntryRepository;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    private ActivityDTO convertToDTO(ActivityEntry entity) {
        ActivityDTO dto = new ActivityDTO();
        dto.setId(entity.getId());
        dto.setStartTime(entity.getStartTime());
        dto.setEndTime(entity.getEndTime());
        dto.setCategory(entity.getCategory());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        if (entity.getEntryDate() != null) {
            dto.setEntryDate(entity.getEntryDate().toString());
        }
        return dto;
    }

    private ActivityEntry convertToEntity(ActivityDTO dto) {
        ActivityEntry entity = new ActivityEntry();
        entity.setId(dto.getId());
        entity.setStartTime(dto.getStartTime());
        entity.setEndTime(dto.getEndTime());
        entity.setCategory(dto.getCategory());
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
        String userEmail = getCurrentUserEmail();
        logger.info("Creating activity for user: {}", userEmail);

        ActivityEntry entity = convertToEntity(activity);
        entity.setId(null);
        entity.setUserEmail(userEmail);

        LocalDateTime now = LocalDateTime.now();
        entity.setCreatedAt(now);
        entity.setUpdatedAt(now);

        ActivityEntry saved = activityEntryRepository.save(entity);
        logger.info("Activity saved with ID: {}", saved.getId());
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @GetMapping
    public ResponseEntity<List<ActivityDTO>> getAllActivities(
            @RequestParam(required = false) String category) {

        String userEmail = getCurrentUserEmail();

        List<ActivityEntry> entities;
        if (category != null && !category.isEmpty() && !category.equals("all")) {
            entities = activityEntryRepository.findByUserEmailAndCategory(userEmail, category);
        } else {
            entities = activityEntryRepository.findByUserEmailOrderByCreatedAtDesc(userEmail);
        }

        List<ActivityDTO> dtos = entities.stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/categories")
    public ResponseEntity<List<String>> getAllCategories() {
        String userEmail = getCurrentUserEmail();
        List<String> categories = activityEntryRepository.findDistinctCategoriesByUserEmail(userEmail);
        return ResponseEntity.ok(categories);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ActivityDTO> updateActivity(@PathVariable Long id, @RequestBody ActivityDTO updatedActivity) {
        String userEmail = getCurrentUserEmail();

        // only let users update their own activities
        ActivityEntry existing = activityEntryRepository.findByIdAndUserEmail(id, userEmail)
                .orElse(null);

        if (existing == null) {
            return ResponseEntity.notFound().build();
        }

        ActivityEntry entity = convertToEntity(updatedActivity);
        entity.setId(id);
        entity.setUserEmail(userEmail);
        entity.setCreatedAt(existing.getCreatedAt());
        entity.setUpdatedAt(LocalDateTime.now());

        ActivityEntry saved = activityEntryRepository.save(entity);
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteActivity(@PathVariable Long id) {
        String userEmail = getCurrentUserEmail();

        if (!activityEntryRepository.existsByIdAndUserEmail(id, userEmail)) {
            return ResponseEntity.notFound().build();
        }

        activityEntryRepository.deleteById(id);
        return ResponseEntity.ok("Activity deleted successfully");
    }
}
