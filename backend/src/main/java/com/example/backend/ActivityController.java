package com.example.backend;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import com.example.demo.config.CurrentUser;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/activities")
public class ActivityController {

    private static final Logger logger = LoggerFactory.getLogger(ActivityController.class);

    private final ActivityService activityService;
    private final ActivityMapper mapper;
    private final CurrentUser currentUser;

    public ActivityController(ActivityService activityService, ActivityMapper mapper, CurrentUser currentUser) {
        this.activityService = activityService;
        this.mapper = mapper;
        this.currentUser = currentUser;
    }

    @PostMapping
    public ResponseEntity<ActivityDTO> createActivity(@RequestBody ActivityDTO activity) {
        String userEmail = currentUser.email();
        logger.info("Creating activity for user: {}", userEmail);

        ActivityEntry saved = activityService.create(mapper.toEntity(activity), userEmail);
        logger.info("Activity saved with ID: {}", saved.getId());
        return ResponseEntity.ok(mapper.toDto(saved));
    }

    @GetMapping
    public ResponseEntity<List<ActivityDTO>> getAllActivities(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String from,
            @RequestParam(required = false) String to) {

        String userEmail = currentUser.email();
        List<ActivityEntry> entities = from != null && to != null
                ? activityService.between(userEmail, LocalDate.parse(from), LocalDate.parse(to))
                : activityService.list(userEmail, category);

        return ResponseEntity.ok(entities.stream().map(mapper::toDto).collect(Collectors.toList()));
    }

    @GetMapping("/categories")
    public ResponseEntity<List<String>> getAllCategories() {
        return ResponseEntity.ok(activityService.categories(currentUser.email()));
    }

    @PostMapping("/copy")
    public ResponseEntity<Map<String, Object>> copyActivities(
            @RequestParam String from,
            @RequestParam String to,
            @RequestParam String target) {
        int copied = activityService.copyDays(currentUser.email(),
                LocalDate.parse(from), LocalDate.parse(to), LocalDate.parse(target));
        return ResponseEntity.ok(Map.of("copied", copied));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ActivityDTO> updateActivity(@PathVariable Long id, @RequestBody ActivityDTO updatedActivity) {
        ActivityEntry saved = activityService.update(id, mapper.toEntity(updatedActivity), currentUser.email());
        return ResponseEntity.ok(mapper.toDto(saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteActivity(@PathVariable Long id) {
        activityService.delete(id, currentUser.email());
        return ResponseEntity.ok("Activity deleted successfully");
    }
}
