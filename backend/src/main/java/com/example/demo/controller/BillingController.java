package com.example.demo.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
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
public class BillingController {

    private static final Logger logger = LoggerFactory.getLogger(BillingController.class);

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
            logger.error("Error fetching plans", e);
            return ResponseEntity.badRequest().body("Error fetching plans");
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
            logger.error("Error fetching subscription", e);
            return ResponseEntity.badRequest().body("Error fetching subscription");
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
            logger.error("Error fetching usage", e);
            return ResponseEntity.badRequest().body("Error fetching usage");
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
            logger.error("Error fetching invoices", e);
            return ResponseEntity.badRequest().body("Error fetching invoices");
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
            logger.error("Error updating subscription", e);
            return ResponseEntity.badRequest().body("Error updating subscription");
        }
    }
}
