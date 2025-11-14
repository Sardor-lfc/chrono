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

    /**
     * Create notifications for a new project comment
     */
    @Transactional
    public void createProjectCommentNotifications(ProjectComment comment, String currentUserEmail) {
        logger.debug("Creating notifications for project comment {}", comment.getId());

        Set<String> notifyUsers = new HashSet<>();

        // If it's a reply, notify the parent comment author
        if (comment.getParent() != null) {
            ProjectComment parentComment = comment.getParent();
            // Don't notify yourself
            if (!isCurrentUser(parentComment.getAuthorName(), currentUserEmail)) {
                String parentAuthorEmail = extractEmail(parentComment.getAuthorName());
                if (parentAuthorEmail != null) {
                    String projectName = comment.getProject().getName() != null
                        ? comment.getProject().getName()
                        : "Project #" + comment.getProject().getId();
                    String commentPreview = getCommentPreview(comment.getContent());

                    notifyUsers.add(parentAuthorEmail);
                    createNotification(
                        parentAuthorEmail,
                        NotificationType.REPLY,
                        "Reply on " + projectName,
                        "\"" + commentPreview + "\"",
                        "project",
                        comment.getProject().getId(),
                        comment.getId(),
                        comment.getAuthorName(),
                        comment.getAuthorAvatar()
                    );
                }
            }
        }

        // Notify mentioned users
        if (comment.getMentions() != null) {
            for (String mention : comment.getMentions()) {
                String mentionedEmail = extractEmail(mention);
                if (mentionedEmail != null &&
                    !isCurrentUser(mention, currentUserEmail) &&
                    !notifyUsers.contains(mentionedEmail)) {

                    String projectName = comment.getProject().getName() != null
                        ? comment.getProject().getName()
                        : "Project #" + comment.getProject().getId();
                    String commentPreview = getCommentPreview(comment.getContent());

                    notifyUsers.add(mentionedEmail);
                    createNotification(
                        mentionedEmail,
                        NotificationType.MENTION,
                        "Mentioned in " + projectName,
                        "\"" + commentPreview + "\"",
                        "project",
                        comment.getProject().getId(),
                        comment.getId(),
                        comment.getAuthorName(),
                        comment.getAuthorAvatar()
                    );
                }
            }
        }

        // FOR DEMO: Create a notification for yourself to see it working
        // In production, you'd notify project owner, team members, etc.
        if (currentUserEmail != null && !currentUserEmail.isEmpty()) {
            String projectName = comment.getProject().getName() != null
                ? comment.getProject().getName()
                : "Project #" + comment.getProject().getId();

            String commentPreview = getCommentPreview(comment.getContent());

            createNotification(
                currentUserEmail,
                NotificationType.COMMENT,
                "New Comment on " + projectName,
                "\"" + commentPreview + "\"",
                "project",
                comment.getProject().getId(),
                comment.getId(),
                comment.getAuthorName(),
                comment.getAuthorAvatar()
            );
            notifyUsers.add(currentUserEmail);
        }

        logger.debug("Created {} notifications for project comment {}", notifyUsers.size(), comment.getId());
    }

    /**
     * Create notifications for a new timesheet comment
     */
    @Transactional
    public void createTimesheetCommentNotifications(TimesheetComment comment, String currentUserEmail) {
        logger.debug("Creating notifications for timesheet comment {}", comment.getId());

        Set<String> notifyUsers = new HashSet<>();

        // If it's a reply, notify the parent comment author
        if (comment.getParent() != null) {
            TimesheetComment parentComment = comment.getParent();
            if (!isCurrentUser(parentComment.getAuthorName(), currentUserEmail)) {
                String parentAuthorEmail = extractEmail(parentComment.getAuthorName());
                if (parentAuthorEmail != null) {
                    notifyUsers.add(parentAuthorEmail);
                    createNotification(
                        parentAuthorEmail,
                        NotificationType.REPLY,
                        "New Reply to Your Comment",
                        comment.getAuthorName() + " replied to your comment on Timesheet #" + comment.getTimesheet().getId(),
                        "timesheet",
                        comment.getTimesheet().getId(),
                        comment.getId(),
                        comment.getAuthorName(),
                        comment.getAuthorAvatar()
                    );
                }
            }
        }

        // Notify mentioned users
        if (comment.getMentions() != null) {
            for (String mention : comment.getMentions()) {
                String mentionedEmail = extractEmail(mention);
                if (mentionedEmail != null &&
                    !isCurrentUser(mention, currentUserEmail) &&
                    !notifyUsers.contains(mentionedEmail)) {

                    notifyUsers.add(mentionedEmail);
                    createNotification(
                        mentionedEmail,
                        NotificationType.MENTION,
                        "You Were Mentioned",
                        comment.getAuthorName() + " mentioned you in a comment on Timesheet #" + comment.getTimesheet().getId(),
                        "timesheet",
                        comment.getTimesheet().getId(),
                        comment.getId(),
                        comment.getAuthorName(),
                        comment.getAuthorAvatar()
                    );
                }
            }
        }

        // FOR DEMO: Create a notification for yourself to see it working
        // In production, you'd notify project owner, team members, etc.
        if (currentUserEmail != null && !currentUserEmail.isEmpty()) {
            String timesheetName = "Timesheet #" + comment.getTimesheet().getId();
            String commentPreview = getCommentPreview(comment.getContent());

            createNotification(
                currentUserEmail,
                NotificationType.COMMENT,
                "New Comment on " + timesheetName,
                "\"" + commentPreview + "\"",
                "timesheet",
                comment.getTimesheet().getId(),
                comment.getId(),
                comment.getAuthorName(),
                comment.getAuthorAvatar()
            );
            notifyUsers.add(currentUserEmail);
        }

        logger.debug("Created {} notifications for timesheet comment {}", notifyUsers.size(), comment.getId());
    }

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
