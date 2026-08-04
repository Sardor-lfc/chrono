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
    private static final int PREVIEW_LENGTH = 50;

    private final NotificationRepository notificationRepository;
    private final NotificationDispatcher dispatcher;

    public NotificationService(NotificationRepository notificationRepository,
                               NotificationDispatcher dispatcher) {
        this.notificationRepository = notificationRepository;
        this.dispatcher = dispatcher;
    }

    @Transactional
    public void createCommentNotifications(CommentEvent event, String currentUserEmail) {
        Commentable target = event.target();
        String label = target.displayLabel();
        String preview = "\"" + previewOf(event.content()) + "\"";

        Set<String> notified = new HashSet<>();

        if (event.parentAuthorName() != null && !isCurrentUser(event.parentAuthorName(), currentUserEmail)) {
            String email = extractEmail(event.parentAuthorName());
            if (email != null) {
                notified.add(email);
                save(email, NotificationType.REPLY, "Reply on " + label, preview, event);
            }
        }

        if (event.mentions() != null) {
            for (String mention : event.mentions()) {
                String email = extractEmail(mention);
                if (email == null || isCurrentUser(mention, currentUserEmail) || notified.contains(email)) continue;
                notified.add(email);
                save(email, NotificationType.MENTION, "Mentioned in " + label, preview, event);
            }
        }

        // demo self-notify so the user sees it working; replace with real recipient logic later
        if (currentUserEmail != null && !currentUserEmail.isEmpty()) {
            notified.add(currentUserEmail);
            save(currentUserEmail, NotificationType.COMMENT, "New Comment on " + label, preview, event);
        }

        logger.debug("Created {} notifications for {} comment {}", notified.size(), target.entityType(), event.id());
    }

    @Deprecated
    @Transactional
    public void createProjectCommentNotifications(ProjectComment comment, String currentUserEmail) {
        createCommentNotifications(comment, currentUserEmail);
    }

    @Deprecated
    @Transactional
    public void createTimesheetCommentNotifications(TimesheetComment comment, String currentUserEmail) {
        createCommentNotifications(comment, currentUserEmail);
    }

    // for notifications the app raises itself, like a budget warning or a forgotten timer,
    // rather than ones a person triggered by commenting
    @Transactional
    public Notification notifySystem(String userEmail, NotificationType type, String title,
                                     String message, String entityType, Long entityId) {
        if (userEmail == null || userEmail.isBlank()) return null;

        Notification n = new Notification();
        n.setUserEmail(userEmail);
        n.setType(type);
        n.setTitle(title);
        n.setMessage(message);
        n.setEntityType(entityType);
        n.setEntityId(entityId);
        n.setAuthorName("Chrono");

        Notification saved = notificationRepository.save(n);
        dispatcher.dispatch(saved);
        return saved;
    }

    private void save(String userEmail, NotificationType type, String title, String message, CommentEvent event) {
        Commentable target = event.target();
        Notification n = new Notification();
        n.setUserEmail(userEmail);
        n.setType(type);
        n.setTitle(title);
        n.setMessage(message);
        n.setEntityType(target.entityType());
        n.setEntityId(target.entityId());
        n.setCommentId(event.id());
        n.setAuthorName(event.authorName());
        n.setAuthorAvatar(event.authorAvatar());
        dispatcher.dispatch(notificationRepository.save(n));
    }

    public List<NotificationDTO> getUserNotifications(String userEmail) {
        logger.debug("Fetching notifications for user {}", userEmail);
        return notificationRepository.findByUserEmailOrderByCreatedAtDesc(userEmail).stream()
            .map(this::toDto)
            .collect(Collectors.toList());
    }

    public List<NotificationDTO> getUnreadNotifications(String userEmail) {
        logger.debug("Fetching unread notifications for user {}", userEmail);
        return notificationRepository.findByUserEmailAndReadFalseOrderByCreatedAtDesc(userEmail).stream()
            .map(this::toDto)
            .collect(Collectors.toList());
    }

    public long getUnreadCount(String userEmail) {
        return notificationRepository.countByUserEmailAndReadFalse(userEmail);
    }

    @Transactional
    public boolean markAsRead(Long notificationId, String userEmail) {
        logger.debug("Marking notification {} as read for user {}", notificationId, userEmail);
        return notificationRepository.markAsRead(notificationId, userEmail) > 0;
    }

    @Transactional
    public int markAllAsRead(String userEmail) {
        logger.debug("Marking all notifications as read for user {}", userEmail);
        return notificationRepository.markAllAsRead(userEmail);
    }

    private NotificationDTO toDto(Notification n) {
        NotificationDTO dto = new NotificationDTO();
        dto.setId(n.getId());
        dto.setType(n.getType());
        dto.setTitle(n.getTitle());
        dto.setMessage(n.getMessage());
        dto.setEntityType(n.getEntityType());
        dto.setEntityId(n.getEntityId());
        dto.setCommentId(n.getCommentId());
        dto.setRead(n.isRead());
        dto.setCreatedAt(n.getCreatedAt());
        dto.setReadAt(n.getReadAt());
        dto.setAuthorName(n.getAuthorName());
        dto.setAuthorAvatar(n.getAuthorAvatar());
        return dto;
    }

    private String extractEmail(String authorName) {
        if (authorName == null) return null;
        return authorName.contains("@") ? authorName : null;
    }

    private boolean isCurrentUser(String authorName, String currentUserEmail) {
        if (currentUserEmail == null) return false;
        return authorName != null && authorName.equalsIgnoreCase(currentUserEmail);
    }

    private String previewOf(String content) {
        if (content == null) return "";
        String cleaned = content.trim().replaceAll("\\s+", " ");
        if (cleaned.length() <= PREVIEW_LENGTH) return cleaned;
        return cleaned.substring(0, PREVIEW_LENGTH) + "...";
    }
}
