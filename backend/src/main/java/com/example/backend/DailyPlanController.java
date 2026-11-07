package com.example.backend;

import java.time.LocalDate;
import java.util.Map;

import com.example.demo.config.CurrentUser;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/daily-plans")
public class DailyPlanController {

    private static final Logger logger = LoggerFactory.getLogger(DailyPlanController.class);

    private final DailyPlanService plans;
    private final CurrentUser currentUser;

    public DailyPlanController(DailyPlanService plans, CurrentUser currentUser) {
        this.plans = plans;
        this.currentUser = currentUser;
    }

    @GetMapping("/context")
    public ResponseEntity<Map<String, Object>> getPlanContext() {
        try {
            String userEmail = currentUser.email();
            Map<String, Object> context = plans.context(userEmail);
            logger.info("Fetched plan context for user {}", userEmail);
            return ResponseEntity.ok(context);
        } catch (Exception err) {
            logger.error("Error fetching plan context: {}", err.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping
    public ResponseEntity<DailyPlanDTO> createPlan(@RequestBody DailyPlanDTO planDTO) {
        try {
            String userEmail = currentUser.email();
            DailyPlanDTO saved = plans.create(planDTO, userEmail);
            logger.info("Created daily plan for user: {}", userEmail);
            return ResponseEntity.ok(saved);
        } catch (Exception err) {
            logger.error("Error creating daily plan: {}", err.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping
    public ResponseEntity<?> getPlan(@RequestParam(required = false) String date) {
        try {
            String userEmail = currentUser.email();

            if (date != null) {
                return ResponseEntity.ok(plans.findForDate(userEmail, LocalDate.parse(date)).orElse(null));
            }
            return ResponseEntity.ok(plans.listFor(userEmail));
        } catch (Exception err) {
            logger.error("Error fetching daily plan: {}", err.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<DailyPlanDTO> updatePlan(@PathVariable Long id, @RequestBody DailyPlanDTO planDTO) {
        try {
            return plans.update(id, planDTO, currentUser.email())
                    .map(saved -> {
                        logger.info("Updated daily plan ID: {}", id);
                        return ResponseEntity.ok(saved);
                    })
                    .orElse(ResponseEntity.notFound().build());
        } catch (Exception err) {
            logger.error("Error updating daily plan: {}", err.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deletePlan(@PathVariable Long id) {
        try {
            if (!plans.delete(id, currentUser.email())) {
                return ResponseEntity.notFound().build();
            }
            logger.info("Deleted daily plan ID: {}", id);
            return ResponseEntity.ok("Daily plan deleted");
        } catch (Exception err) {
            logger.error("Error deleting daily plan: {}", err.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }
}
