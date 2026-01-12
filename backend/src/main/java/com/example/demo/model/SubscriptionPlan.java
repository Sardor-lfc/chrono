package com.example.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "subscription_plans")
public class SubscriptionPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String planId; // starter, professional, enterprise

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private Integer price;

    @Column(nullable = false)
    private String period = "monthly"; // monthly, yearly

    @Column(columnDefinition = "TEXT")
    private String features; // JSON array of features

    private Boolean isPopular = false;

    private Integer projectLimit = -1; // -1 means unlimited

    private Integer teamMemberLimit = -1;

    private Integer storageLimitGb = 10;

    public SubscriptionPlan() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getPlanId() { return planId; }
    public void setPlanId(String planId) { this.planId = planId; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Integer getPrice() { return price; }
    public void setPrice(Integer price) { this.price = price; }

    public String getPeriod() { return period; }
    public void setPeriod(String period) { this.period = period; }

    public String getFeatures() { return features; }
    public void setFeatures(String features) { this.features = features; }

    public Boolean getIsPopular() { return isPopular; }
    public void setIsPopular(Boolean isPopular) { this.isPopular = isPopular; }

    public Integer getProjectLimit() { return projectLimit; }
    public void setProjectLimit(Integer projectLimit) { this.projectLimit = projectLimit; }

    public Integer getTeamMemberLimit() { return teamMemberLimit; }
    public void setTeamMemberLimit(Integer teamMemberLimit) { this.teamMemberLimit = teamMemberLimit; }

    public Integer getStorageLimitGb() { return storageLimitGb; }
    public void setStorageLimitGb(Integer storageLimitGb) { this.storageLimitGb = storageLimitGb; }
}
