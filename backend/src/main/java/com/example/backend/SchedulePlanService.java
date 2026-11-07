package com.example.backend;

import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SchedulePlanService {

    private final SchedulePlanRepository repo;

    public SchedulePlanService(SchedulePlanRepository repo) {
        this.repo = repo;
    }

    public List<SchedulePlan> listFor(String userEmail) {
        return repo.findByUserEmailOrderByCreatedAtDesc(userEmail);
    }

    public SchedulePlan create(SchedulePlan plan, String userEmail) {
        LocalDateTime now = LocalDateTime.now();
        plan.setUserEmail(userEmail);
        plan.setCreatedAt(now);
        plan.setUpdatedAt(now);
        return repo.save(plan);
    }

    public boolean delete(Long id, String userEmail) {
        if (!repo.existsByIdAndUserEmail(id, userEmail)) return false;
        repo.deleteById(id);
        return true;
    }
}
