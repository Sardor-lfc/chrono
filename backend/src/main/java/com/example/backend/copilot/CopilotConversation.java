package com.example.backend.copilot;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "copilot_conversations", indexes = {
    @Index(name = "idx_copilot_conv_user", columnList = "user_email"),
    @Index(name = "idx_copilot_conv_created", columnList = "created_at")
})
public class CopilotConversation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email", nullable = false)
    private String userEmail;

    @Column(name = "title")
    private String title;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    // no @OneToMany here - we query messages through CopilotMessageRepository
    // to avoid lazy loading issues with open-in-view=false

    public CopilotConversation() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
    }

    public CopilotConversation(String userEmail, String title) {
        this();
        this.userEmail = userEmail;
        this.title = title;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
