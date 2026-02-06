package com.example.backend;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "daily_plans", indexes = {
    @Index(name = "idx_daily_plan_user_date", columnList = "user_email, plan_date"),
    @Index(name = "idx_daily_plan_user", columnList = "user_email")
})
public class DailyPlan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email")
    private String userEmail;

    @Column(name = "plan_date", nullable = false)
    private LocalDate planDate;

    @Column(columnDefinition = "TEXT")
    private String summary;

    @Column(name = "total_planned_hours")
    private Double totalPlannedHours = 0.0;

    @Column(nullable = false)
    private String status = "generated";

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @OneToMany(mappedBy = "dailyPlan", cascade = CascadeType.ALL, orphanRemoval = true)
    @OrderBy("sortOrder ASC")
    private List<DailyPlanBlock> blocks = new ArrayList<>();

    public DailyPlan() {}

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

    public LocalDate getPlanDate() { return planDate; }
    public void setPlanDate(LocalDate planDate) { this.planDate = planDate; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }

    public Double getTotalPlannedHours() { return totalPlannedHours; }
    public void setTotalPlannedHours(Double totalPlannedHours) { this.totalPlannedHours = totalPlannedHours; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public List<DailyPlanBlock> getBlocks() { return blocks; }
    public void setBlocks(List<DailyPlanBlock> blocks) { this.blocks = blocks; }

    public void addBlock(DailyPlanBlock block) {
        blocks.add(block);
        block.setDailyPlan(this);
    }
}
