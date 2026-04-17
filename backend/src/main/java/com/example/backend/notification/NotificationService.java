package com.example.backend.notification;

import com.example.backend.ProjectComment;
import com.example.backend.TimesheetComment;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class NotificationService {

    private static final Logger logger = LoggerFactory.getLogger(NotificationService.class);
    private final NotificationRepository notificationRepository;

    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    @Transactional
    public void createProjectCommentNotifications(ProjectComment comment, String currentUserEmail) {
        String projectName = comment.getProject().getName() != null
            ? comment.getProject().getName()
            : "Project #" + comment.getProject().getId();
        String preview = getCommentPreview(comment.getContent());
        String parentAuthor = comment.getParent() != null ? comment.getParent().getAuthorName() : null;

        notifyForComment(
            new CommentNotification(
                "project",
                comment.getProject().getId(),
                comment.getId(),
                comment.getAuthorName(),
                comment.getAuthorAvatar(),
                parentAuthor,
                comment.getMentions(),
                currentUserEmail,
                "Reply on " + projectName, "\"" + preview + "\"",
                "Mentioned in " + projectName, "\"" + preview + "\"",
                "New Comment on " + projectName, "\"" + preview + "\""
            )
        );
    }

    @Transactional
    public void createTimesheetCommentNotifications(TimesheetComment comment, String currentUserEmail) {
        Long tsId = comment.getTimesheet().getId();
        String preview = getCommentPreview(comment.getContent());
        String parentAuthor = comment.getParent() != null ? comment.getParent().getAuthorName() : null;

        notifyForComment(
            new CommentNotification(
                "timesheet",
                tsId,
                comment.getId(),
                comment.getAuthorName(),
                comment.getAuthorAvatar(),
                parentAuthor,
                comment.getMentions(),
                currentUserEmail,
                "New Reply to Your Comment",
                comment.getAuthorName() + " replied to your comment on Timesheet #" + tsId,
                "You Were Mentioned",
                comment.getAuthorName() + " mentioned you in a comment on Timesheet #" + tsId,
                "New Comment on Timesheet #" + tsId, "\"" + preview + "\""
            )
        );
    }

    private void notifyForComment(CommentNotification n) {
        Set<String> notified = new HashSet<>();

        if (n.parentAuthorName() != null && !isCurrentUser(n.parentAuthorName(), n.currentUserEmail())) {
            String email = extractEmail(n.parentAuthorName());
            if (email != null) {
                notified.add(email);
                createNotification(email, NotificationType.REPLY, n.replyTitle(), n.replyMessage(),
                    n.entityType(), n.entityId(), n.commentId(), n.authorName(), n.authorAvatar());
            }
        }

        if (n.mentions() != null) {
            for (String mention : n.mentions()) {
                String email = extractEmail(mention);
                if (email == null || isCurrentUser(mention, n.currentUserEmail()) || notified.contains(email)) continue;

                notified.add(email);
                createNotification(email, NotificationType.MENTION, n.mentionTitle(), n.mentionMessage(),
                    n.entityType(), n.entityId(), n.commentId(), n.authorName(), n.authorAvatar());
            }
        }

        // demo self-notify so the user sees it working; replace with real recipient logic later
        if (n.currentUserEmail() != null && !n.currentUserEmail().isEmpty()) {
            notified.add(n.currentUserEmail());
            createNotification(n.currentUserEmail(), NotificationType.COMMENT, n.selfTitle(), n.selfMessage(),
                n.entityType(), n.entityId(), n.commentId(), n.authorName(), n.authorAvatar());
        }

        logger.debug("Created {} notifications for {} comment {}", notified.size(), n.entityType(), n.commentId());
    }

    private record CommentNotification(
        String entityType,
        Long entityId,
        Long commentId,
        String authorName,
        String authorAvatar,
        String parentAuthorName,
        List<String> mentions,
        String currentUserEmail,
        String replyTitle,
        String replyMessage,
        String mentionTitle,
        String mentionMessage,
        String selfTitle,
        String selfMessage
    ) {}

    /**
     * Create a notification
     */
    private void createNotification(String userEmail, NotificationType type, String title,
                                   String message, String entityType, Long entityId,
                                   Long commentId, String authorName, String authorAvatar) {
        Notification notification = new Notification();
        notification.setUserEmail(userEmail);
        notification.setType(type);
        notification.setTitle(title);
        notification.setMessage(message);
        notification.setEntityType(entityType);
        notification.setEntityId(entityId);
        notification.setCommentId(commentId);
        notification.setAuthorName(authorName);
        notification.setAuthorAvatar(authorAvatar);

        notificationRepository.save(notification);
    }

    /**
     * Get all notifications for a user
     */
    public List<NotificationDTO> getUserNotifications(String userEmail) {
        logger.debug("Fetching notifications for user {}", userEmail);
        List<Notification> notifications = notificationRepository.findByUserEmailOrderByCreatedAtDesc(userEmail);
        return notifications.stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    /**
     * Get unread notifications for a user
     */
    public List<NotificationDTO> getUnreadNotifications(String userEmail) {
        logger.debug("Fetching unread notifications for user {}", userEmail);
        List<Notification> notifications = notificationRepository.findByUserEmailAndReadFalseOrderByCreatedAtDesc(userEmail);
        return notifications.stream()
            .map(this::convertToDTO)
            .collect(Collectors.toList());
    }

    /**
     * Get unread count for a user
     */
    public long getUnreadCount(String userEmail) {
        return notificationRepository.countByUserEmailAndReadFalse(userEmail);
    }

    /**
     * Mark a notification as read
     */
    @Transactional
    public boolean markAsRead(Long notificationId, String userEmail) {
        logger.debug("Marking notification {} as read for user {}", notificationId, userEmail);
        int updated = notificationRepository.markAsRead(notificationId, userEmail);
        return updated > 0;
    }

    /**
     * Mark all notifications as read for a user
     */
    @Transactional
    public int markAllAsRead(String userEmail) {
        logger.debug("Marking all notifications as read for user {}", userEmail);
        return notificationRepository.markAllAsRead(userEmail);
    }

    /**
     * Convert Notification entity to DTO
     */
    private NotificationDTO convertToDTO(Notification notification) {
        NotificationDTO dto = new NotificationDTO();
        dto.setId(notification.getId());
        dto.setType(notification.getType());
        dto.setTitle(notification.getTitle());
        dto.setMessage(notification.getMessage());
        dto.setEntityType(notification.getEntityType());
        dto.setEntityId(notification.getEntityId());
        dto.setCommentId(notification.getCommentId());
        dto.setRead(notification.isRead());
        dto.setCreatedAt(notification.getCreatedAt());
        dto.setReadAt(notification.getReadAt());
        dto.setAuthorName(notification.getAuthorName());
        dto.setAuthorAvatar(notification.getAuthorAvatar());
        return dto;
    }

    /**
     * Extract email from author name (if it contains email format)
     * For now, we'll assume authorName might be an email or we return a placeholder
     */
    private String extractEmail(String authorName) {
        if (authorName == null) return null;
        // If it looks like an email, return it
        if (authorName.contains("@")) {
            return authorName;
        }
        // For demo purposes, we can return null or a constructed email
        // In a real system, you'd have a user lookup
        return null;
    }

    /**
     * Check if the author is the current user
     */
    private boolean isCurrentUser(String authorName, String currentUserEmail) {
        if (currentUserEmail == null) return false;
        return authorName != null && authorName.equalsIgnoreCase(currentUserEmail);
    }

    /**
     * Create a preview of the comment content (first 50 characters)
     */
    private String getCommentPreview(String content) {
        if (content == null) return "";

        // Remove extra whitespace and line breaks
        String cleaned = content.trim().replaceAll("\\s+", " ");

        // Return first 50 characters with ellipsis if longer
        if (cleaned.length() <= 50) {
            return cleaned;
        }
        return cleaned.substring(0, 50) + "...";
    }
}
