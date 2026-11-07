package com.example.backend;

import java.util.List;

import com.example.demo.config.CurrentUser;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/schedule-plans")
public class SchedulePlanController {

    private static final Logger logger = LoggerFactory.getLogger(SchedulePlanController.class);

    private final SchedulePlanService plans;
    private final CurrentUser currentUser;

    public SchedulePlanController(SchedulePlanService plans, CurrentUser currentUser) {
        this.plans = plans;
        this.currentUser = currentUser;
    }

    @GetMapping
    public ResponseEntity<List<SchedulePlan>> getAllSchedulePlans() {
        String userEmail = currentUser.email();
        List<SchedulePlan> all = plans.listFor(userEmail);
        logger.info("Returning {} schedule plans for user: {}", all.size(), userEmail);
        return ResponseEntity.ok(all);
    }

    @PostMapping
    public ResponseEntity<SchedulePlan> createSchedulePlan(@RequestBody SchedulePlan plan) {
        String userEmail = currentUser.email();
        SchedulePlan saved = plans.create(plan, userEmail);
        logger.info("Created schedule plan for user: {}", userEmail);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteSchedulePlan(@PathVariable Long id) {
        if (!plans.delete(id, currentUser.email())) {
            return ResponseEntity.notFound().build();
        }
        logger.info("Deleted schedule plan: {}", id);
        return ResponseEntity.ok("Schedule plan deleted");
    }
}
