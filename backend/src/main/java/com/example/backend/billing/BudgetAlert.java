package com.example.backend.billing;

import java.time.LocalDateTime;

import jakarta.persistence.*;

// one row per threshold already warned about, otherwise crossing 80% once would resend
// the same notification on every save after it
@Entity
@Table(name = "budget_alerts", indexes = {
    @Index(name = "idx_budget_alert_user", columnList = "user_email")
}, uniqueConstraints = {
    @UniqueConstraint(name = "uq_budget_alert_project_threshold", columnNames = {"project_id", "threshold"})
})
public class BudgetAlert {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email", nullable = false)
    private String userEmail;

    @Column(name = "project_id", nullable = false)
    private Long projectId;

    @Column(name = "threshold", nullable = false)
    private int threshold;

    @Column(name = "fired_at", nullable = false)
    private LocalDateTime firedAt = LocalDateTime.now();

    public BudgetAlert() {
    }

    public BudgetAlert(String userEmail, Long projectId, int threshold) {
        this.userEmail = userEmail;
        this.projectId = projectId;
        this.threshold = threshold;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public int getThreshold() {
        return threshold;
    }

    public void setThreshold(int threshold) {
        this.threshold = threshold;
    }

    public LocalDateTime getFiredAt() {
        return firedAt;
    }

    public void setFiredAt(LocalDateTime firedAt) {
        this.firedAt = firedAt;
    }
}
