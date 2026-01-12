package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import com.example.demo.model.*;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.BillingService;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/billing")
@CrossOrigin(origins = "*")
public class BillingController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BillingService billingService;

    private Long getCurrentUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        return userRepository.findByEmail(email).map(User::getId).orElse(null);
    }

    @GetMapping("/plans")
    public ResponseEntity<?> getPlans() {
        try {
            List<SubscriptionPlan> plans = billingService.getAllPlans();
            List<Map<String, Object>> result = plans.stream()
                .map(billingService::planToMap)
                .collect(Collectors.toList());
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching plans: " + e.getMessage());
        }
    }

    @GetMapping("/subscription")
    public ResponseEntity<?> getCurrentSubscription() {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }
            return ResponseEntity.ok(billingService.getSubscriptionDetails(userId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching subscription: " + e.getMessage());
        }
    }

    @GetMapping("/usage")
    public ResponseEntity<?> getUsageStats() {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }
            return ResponseEntity.ok(billingService.getUsageStats(userId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching usage: " + e.getMessage());
        }
    }

    @GetMapping("/invoices")
    public ResponseEntity<?> getInvoices() {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }
            return ResponseEntity.ok(billingService.getUserInvoices(userId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error fetching invoices: " + e.getMessage());
        }
    }

    @PutMapping("/subscription")
    public ResponseEntity<?> updateSubscription(@RequestBody Map<String, String> body) {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }

            String planId = body.get("planId");
            if (planId == null) {
                return ResponseEntity.badRequest().body("Plan ID is required");
            }

            if (billingService.getPlanById(planId) == null) {
                return ResponseEntity.badRequest().body("Invalid plan ID");
            }

            billingService.updateUserPlan(userId, planId);
            return ResponseEntity.ok(Map.of("message", "Subscription updated successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Error updating subscription: " + e.getMessage());
        }
    }
}
