package com.example.backend;

import java.time.LocalDateTime;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/schedule-plans")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class SchedulePlanController {

    private static final Logger logger = LoggerFactory.getLogger(SchedulePlanController.class);
    private final SchedulePlanRepository schedulePlanRepository;

    public SchedulePlanController(SchedulePlanRepository schedulePlanRepository) {
        this.schedulePlanRepository = schedulePlanRepository;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping
    public ResponseEntity<List<SchedulePlan>> getAllSchedulePlans() {
        String userEmail = getCurrentUserEmail();
        List<SchedulePlan> plans = schedulePlanRepository.findByUserEmailOrderByCreatedAtDesc(userEmail);
        logger.info("Returning {} schedule plans for user: {}", plans.size(), userEmail);
        return ResponseEntity.ok(plans);
    }

    @PostMapping
    public ResponseEntity<SchedulePlan> createSchedulePlan(@RequestBody SchedulePlan plan) {
        String userEmail = getCurrentUserEmail();
        plan.setUserEmail(userEmail);
        plan.setCreatedAt(LocalDateTime.now());
        plan.setUpdatedAt(LocalDateTime.now());
        SchedulePlan saved = schedulePlanRepository.save(plan);
        logger.info("Created schedule plan for user: {}", userEmail);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteSchedulePlan(@PathVariable Long id) {
        String userEmail = getCurrentUserEmail();

        if (!schedulePlanRepository.existsByIdAndUserEmail(id, userEmail)) {
            return ResponseEntity.notFound().build();
        }

        schedulePlanRepository.deleteById(id);
        logger.info("Deleted schedule plan: {}", id);
        return ResponseEntity.ok("Schedule plan deleted");
    }
}
