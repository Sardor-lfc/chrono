package com.example.backend.share;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(name = "client_share_links", indexes = {
    @Index(name = "idx_share_link_user", columnList = "user_email")
}, uniqueConstraints = {
    @UniqueConstraint(name = "uq_share_link_token", columnNames = "token")
})
public class ClientShareLink {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email", nullable = false)
    private String userEmail;

    @Column(name = "client_name", nullable = false)
    private String clientName;

    @Column(nullable = false, length = 64)
    private String token;

    @Column(nullable = false)
    private boolean revoked = false;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    @Column(name = "last_viewed_at")
    private LocalDateTime lastViewedAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

    public String getClientName() { return clientName; }
    public void setClientName(String clientName) { this.clientName = clientName; }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public boolean isRevoked() { return revoked; }
    public void setRevoked(boolean revoked) { this.revoked = revoked; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getLastViewedAt() { return lastViewedAt; }
    public void setLastViewedAt(LocalDateTime lastViewedAt) { this.lastViewedAt = lastViewedAt; }
}
