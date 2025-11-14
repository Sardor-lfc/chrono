package com.example.backend.notification;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(
    name = "notifications",
    indexes = {
        @Index(name = "idx_notifications_user_email", columnList = "user_email"),
        @Index(name = "idx_notifications_read_status", columnList = "is_read"),
        @Index(name = "idx_notifications_created_at", columnList = "created_at")
    }
)
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // User email that should receive this notification
    @Column(name = "user_email", nullable = false)
    private String userEmail;

    // Notification type (e.g., COMMENT, MENTION, REPLY)
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private NotificationType type;

    // Title of the notification
    @Column(nullable = false, length = 255)
    private String title;

    // Message body of the notification
    @Column(nullable = false, columnDefinition = "TEXT")
    private String message;

    // Link/reference to the related entity (e.g., project ID, comment ID)
    @Column(name = "entity_type", length = 50)
    private String entityType; // e.g., "project", "timesheet"

    @Column(name = "entity_id")
    private Long entityId; // ID of the project or timesheet

    @Column(name = "comment_id")
    private Long commentId; // ID of the specific comment

    // Whether the notification has been read
    @Column(name = "is_read", nullable = false)
    private boolean read = false;

    // Timestamp when notification was created
    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    // Timestamp when notification was read
    @Column(name = "read_at")
    private LocalDateTime readAt;

    // Author information (who triggered the notification)
    @Column(name = "author_name", length = 120)
    private String authorName;

    @Column(name = "author_avatar")
    private String authorAvatar;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
    }

    // Getters and setters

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

    public NotificationType getType() {
        return type;
    }

    public void setType(NotificationType type) {
        this.type = type;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getEntityType() {
        return entityType;
    }

    public void setEntityType(String entityType) {
        this.entityType = entityType;
    }

    public Long getEntityId() {
        return entityId;
    }

    public void setEntityId(Long entityId) {
        this.entityId = entityId;
    }

    public Long getCommentId() {
        return commentId;
    }

    public void setCommentId(Long commentId) {
        this.commentId = commentId;
    }

    public boolean isRead() {
        return read;
    }

    public void setRead(boolean read) {
        this.read = read;
        if (read && this.readAt == null) {
            this.readAt = LocalDateTime.now();
        }
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getReadAt() {
        return readAt;
    }

    public void setReadAt(LocalDateTime readAt) {
        this.readAt = readAt;
    }

    public String getAuthorName() {
        return authorName;
    }

    public void setAuthorName(String authorName) {
        this.authorName = authorName;
    }

    public String getAuthorAvatar() {
        return authorAvatar;
    }

    public void setAuthorAvatar(String authorAvatar) {
        this.authorAvatar = authorAvatar;
    }
}
