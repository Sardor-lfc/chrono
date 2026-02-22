package com.example.backend;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "dismissed_suggestions", indexes = {
    @Index(name = "idx_dismissed_user_date", columnList = "user_email, dismissed_date"),
    @Index(name = "idx_dismissed_pattern", columnList = "user_email, pattern_key")
})
public class DismissedSuggestion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email", nullable = false)
    private String userEmail;

    @Column(name = "pattern_key", nullable = false)
    private String patternKey;

    @Column(name = "dismissed_date", nullable = false)
    private LocalDate dismissedDate;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
    }

    public DismissedSuggestion() {}

    public DismissedSuggestion(String userEmail, String patternKey, LocalDate dismissedDate) {
        this.userEmail = userEmail;
        this.patternKey = patternKey;
        this.dismissedDate = dismissedDate;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

    public String getPatternKey() { return patternKey; }
    public void setPatternKey(String patternKey) { this.patternKey = patternKey; }

    public LocalDate getDismissedDate() { return dismissedDate; }
    public void setDismissedDate(LocalDate dismissedDate) { this.dismissedDate = dismissedDate; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
