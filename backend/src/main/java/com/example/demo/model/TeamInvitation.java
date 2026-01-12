package com.example.demo.model;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "team_invitations")
public class TeamInvitation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long invitedByUserId;

    @Column(nullable = false)
    private String email;

    @Column(nullable = false)
    private String role = "member"; // admin, member, viewer

    @Column(nullable = false)
    private String status = "pending"; // pending, accepted, expired

    @Column(nullable = false)
    private OffsetDateTime sentDate;

    @Column(nullable = false)
    private OffsetDateTime expiryDate;

    public TeamInvitation() {}

    public TeamInvitation(Long invitedByUserId, String email, String role) {
        this.invitedByUserId = invitedByUserId;
        this.email = email;
        this.role = role;
        this.status = "pending";
        this.sentDate = OffsetDateTime.now();
        this.expiryDate = OffsetDateTime.now().plusDays(7);
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getInvitedByUserId() { return invitedByUserId; }
    public void setInvitedByUserId(Long invitedByUserId) { this.invitedByUserId = invitedByUserId; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public OffsetDateTime getSentDate() { return sentDate; }
    public void setSentDate(OffsetDateTime sentDate) { this.sentDate = sentDate; }

    public OffsetDateTime getExpiryDate() { return expiryDate; }
    public void setExpiryDate(OffsetDateTime expiryDate) { this.expiryDate = expiryDate; }
}
