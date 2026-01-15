package com.example.backend;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/schedule-plans")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class SchedulePlanController {

    @Autowired
    private SchedulePlanRepository schedulePlanRepository;

    @GetMapping
    public ResponseEntity<List<SchedulePlan>> getAllSchedulePlans() {
        List<SchedulePlan> plans = schedulePlanRepository.findAll();
        return ResponseEntity.ok(plans);
    }

    @PostMapping
    public ResponseEntity<SchedulePlan> createSchedulePlan(@RequestBody SchedulePlan plan) {
        plan.setCreatedAt(LocalDateTime.now());
        plan.setUpdatedAt(LocalDateTime.now());
        SchedulePlan saved = schedulePlanRepository.save(plan);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteSchedulePlan(@PathVariable Long id) {
        if (schedulePlanRepository.existsById(id)) {
            schedulePlanRepository.deleteById(id);
            return ResponseEntity.ok("Schedule plan deleted");
        }
        return ResponseEntity.notFound().build();
    }
}
