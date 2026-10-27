package com.example.backend;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.example.backend.time.TimeMath;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/activities")
public class ActivityController {

    private static final Logger logger = LoggerFactory.getLogger(ActivityController.class);

    private final ActivityEntryRepository activityEntryRepository;
    private final ActivityService activityService;

    public ActivityController(ActivityEntryRepository activityEntryRepository, ActivityService activityService) {
        this.activityEntryRepository = activityEntryRepository;
        this.activityService = activityService;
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
        dto.setProjectName(entity.getProjectName());
        dto.setClientName(entity.getClientName());
        dto.setDescription(entity.getDescription());
        dto.setBillable(entity.isBillable());
        dto.setRateSnapshot(entity.getRateSnapshot());
        dto.setInvoiceId(entity.getInvoiceId());
        dto.setDurationHours(TimeMath.roundHours(entity.durationHours()));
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
        entity.setProjectName(dto.getProjectName());
        entity.setClientName(dto.getClientName());
        entity.setDescription(dto.getDescription());
        entity.setBillable(Boolean.TRUE.equals(dto.getBillable()));
        entity.setRateSnapshot(dto.getRateSnapshot());
        if (dto.getEntryDate() != null && !dto.getEntryDate().isEmpty()) {
            entity.setEntryDate(LocalDate.parse(dto.getEntryDate()));
        }
        return entity;
    }

    @PostMapping
    public ResponseEntity<ActivityDTO> createActivity(@RequestBody ActivityDTO activity) {
        String userEmail = getCurrentUserEmail();
        logger.info("Creating activity for user: {}", userEmail);

        ActivityEntry saved = activityService.create(convertToEntity(activity), userEmail);
        logger.info("Activity saved with ID: {}", saved.getId());
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @GetMapping
    public ResponseEntity<List<ActivityDTO>> getAllActivities(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String from,
            @RequestParam(required = false) String to) {

        String userEmail = getCurrentUserEmail();

        List<ActivityEntry> entities;
        if (from != null && to != null) {
            entities = activityService.between(userEmail, LocalDate.parse(from), LocalDate.parse(to));
        } else if (category != null && !category.isEmpty() && !category.equals("all")) {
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

    @PostMapping("/copy")
    public ResponseEntity<Map<String, Object>> copyActivities(
            @RequestParam String from,
            @RequestParam String to,
            @RequestParam String target) {
        int copied = activityService.copyDays(getCurrentUserEmail(),
                LocalDate.parse(from), LocalDate.parse(to), LocalDate.parse(target));
        return ResponseEntity.ok(Map.of("copied", copied));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ActivityDTO> updateActivity(@PathVariable Long id, @RequestBody ActivityDTO updatedActivity) {
        String userEmail = getCurrentUserEmail();
        ActivityEntry saved = activityService.update(id, convertToEntity(updatedActivity), userEmail);
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteActivity(@PathVariable Long id) {
        String userEmail = getCurrentUserEmail();
        activityService.delete(id, userEmail);
        return ResponseEntity.ok("Activity deleted successfully");
    }
}
