package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.demo.model.*;
import com.example.demo.repository.*;
import com.example.backend.ProjectEntryRepository;
import com.example.backend.TeamMemberRepository;

import java.util.*;

@Service
public class BillingService {

    @Autowired
    private SubscriptionPlanRepository planRepository;

    @Autowired
    private UserSubscriptionRepository subscriptionRepository;

    @Autowired
    private InvoiceRepository invoiceRepository;

    @Autowired
    private ProjectEntryRepository projectRepository;

    @Autowired
    private TeamMemberRepository teamMemberRepository;

    public List<SubscriptionPlan> getAllPlans() {
        List<SubscriptionPlan> plans = planRepository.findAll();
        if (plans.isEmpty()) {
            plans = createDefaultPlans();
        }
        return plans;
    }

    public Map<String, Object> planToMap(SubscriptionPlan plan) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", plan.getPlanId());
        map.put("name", plan.getName());
        map.put("price", plan.getPrice());
        map.put("period", plan.getPeriod());
        map.put("isPopular", plan.getIsPopular());
        map.put("projectLimit", plan.getProjectLimit());
        map.put("teamMemberLimit", plan.getTeamMemberLimit());
        map.put("storageLimitGb", plan.getStorageLimitGb());

        String features = plan.getFeatures();
        if (features != null && !features.isEmpty()) {
            map.put("features", Arrays.asList(features.split("\\|")));
        } else {
            map.put("features", Collections.emptyList());
        }
        return map;
    }

    public UserSubscription getOrCreateSubscription(Long userId) {
        return subscriptionRepository.findByUserId(userId)
            .orElseGet(() -> subscriptionRepository.save(new UserSubscription(userId)));
    }

    public SubscriptionPlan getPlanById(String planId) {
        return planRepository.findByPlanId(planId).orElse(null);
    }

    public Map<String, Object> getSubscriptionDetails(Long userId) {
        UserSubscription sub = getOrCreateSubscription(userId);
        SubscriptionPlan plan = getPlanById(sub.getPlanId());

        Map<String, Object> result = new HashMap<>();
        result.put("planId", sub.getPlanId());
        result.put("status", sub.getStatus());
        result.put("renewalDate", sub.getRenewalDate());
        result.put("startDate", sub.getStartDate());

        if (plan != null) {
            result.put("planName", plan.getName());
            result.put("price", plan.getPrice());
            result.put("period", plan.getPeriod());
            result.put("projectLimit", plan.getProjectLimit());
            result.put("teamMemberLimit", plan.getTeamMemberLimit());
            result.put("storageLimitGb", plan.getStorageLimitGb());
        }
        return result;
    }

    public Map<String, Object> getUsageStats(Long userId) {
        long projectCount = projectRepository.count();
        long teamMemberCount = teamMemberRepository.count();

        UserSubscription sub = subscriptionRepository.findByUserId(userId)
            .orElse(new UserSubscription(userId));
        SubscriptionPlan plan = getPlanById(sub.getPlanId());

        Map<String, Object> result = new HashMap<>();
        result.put("projectsUsed", projectCount);
        result.put("teamMembersUsed", teamMemberCount);
        result.put("storageUsed", 0);

        if (plan != null) {
            result.put("projectsLimit", plan.getProjectLimit());
            result.put("teamMembersLimit", plan.getTeamMemberLimit());
            result.put("storageLimit", plan.getStorageLimitGb());
        } else {
            result.put("projectsLimit", 5);
            result.put("teamMembersLimit", 3);
            result.put("storageLimit", 10);
        }
        return result;
    }

    public List<Map<String, Object>> getUserInvoices(Long userId) {
        List<Invoice> invoices = invoiceRepository.findByUserIdOrderByInvoiceDateDesc(userId);
        List<Map<String, Object>> result = new ArrayList<>();

        for (Invoice inv : invoices) {
            Map<String, Object> map = new HashMap<>();
            map.put("id", "inv_" + String.format("%03d", inv.getId()));
            map.put("date", inv.getInvoiceDate().toString());
            map.put("amount", inv.getAmount());
            map.put("status", inv.getStatus());
            map.put("description", inv.getDescription());
            map.put("downloadUrl", inv.getDownloadUrl());
            result.add(map);
        }
        return result;
    }

    public void updateUserPlan(Long userId, String planId) {
        UserSubscription sub = getOrCreateSubscription(userId);
        sub.setPlanId(planId);
        subscriptionRepository.save(sub);
    }

    private List<SubscriptionPlan> createDefaultPlans() {
        List<SubscriptionPlan> plans = new ArrayList<>();

        plans.add(createPlan("starter", "Starter", 9,
            "5 Projects|3 Team Members|10GB Storage|Basic Analytics|Email Support",
            false, 5, 3, 10));

        plans.add(createPlan("professional", "Professional", 29,
            "Unlimited Projects|10 Team Members|100GB Storage|Advanced Analytics|Priority Support|API Access",
            true, -1, 10, 100));

        plans.add(createPlan("enterprise", "Enterprise", 99,
            "Unlimited Projects|Unlimited Team Members|1TB Storage|Custom Analytics|24/7 Support|API Access|SSO Integration|Custom Integrations",
            false, -1, -1, 1000));

        return plans;
    }

    private SubscriptionPlan createPlan(String id, String name, int price, String features,
                                        boolean popular, int projectLimit, int teamLimit, int storage) {
        SubscriptionPlan plan = new SubscriptionPlan();
        plan.setPlanId(id);
        plan.setName(name);
        plan.setPrice(price);
        plan.setPeriod("monthly");
        plan.setFeatures(features);
        plan.setIsPopular(popular);
        plan.setProjectLimit(projectLimit);
        plan.setTeamMemberLimit(teamLimit);
        plan.setStorageLimitGb(storage);
        return planRepository.save(plan);
    }
}
