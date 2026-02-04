package com.example.backend.copilot;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "copilot_messages", indexes = {
    @Index(name = "idx_copilot_msg_conv", columnList = "conversation_id"),
    @Index(name = "idx_copilot_msg_created", columnList = "created_at")
})
public class CopilotMessage {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "conversation_id", nullable = false)
    private CopilotConversation conversation;

    @Column(nullable = false)
    private String role; // "user" or "assistant"

    @Column(columnDefinition = "TEXT", nullable = false)
    private String content;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    public CopilotMessage() {
        this.createdAt = LocalDateTime.now();
    }

    public CopilotMessage(String role, String content) {
        this();
        this.role = role;
        this.content = content;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public CopilotConversation getConversation() { return conversation; }
    public void setConversation(CopilotConversation conversation) { this.conversation = conversation; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
