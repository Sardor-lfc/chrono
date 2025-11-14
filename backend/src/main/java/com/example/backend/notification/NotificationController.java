package com.example.backend.notification;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/notifications")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class NotificationController {

    private static final Logger logger = LoggerFactory.getLogger(NotificationController.class);
    private final NotificationService notificationService;

    public NotificationController(NotificationService notificationService) {
        this.notificationService = notificationService;
    }

    /**
     * Get all notifications for the current user
     * In a real app, you'd get userEmail from authentication context
     * For now, we'll accept it as a query parameter
     */
    @GetMapping
    public ResponseEntity<List<NotificationDTO>> getAllNotifications(
            @RequestParam(required = false) String userEmail) {

        if (userEmail == null || userEmail.isBlank()) {
            logger.warn("User email not provided for notifications");
            return ResponseEntity.badRequest().build();
        }

        logger.debug("Fetching all notifications for user: {}", userEmail);
        List<NotificationDTO> notifications = notificationService.getUserNotifications(userEmail);
        return ResponseEntity.ok(notifications);
    }

    /**
     * Get only unread notifications for the current user
     */
    @GetMapping("/unread")
    public ResponseEntity<List<NotificationDTO>> getUnreadNotifications(
            @RequestParam(required = false) String userEmail) {

        if (userEmail == null || userEmail.isBlank()) {
            logger.warn("User email not provided for unread notifications");
            return ResponseEntity.badRequest().build();
        }

        logger.debug("Fetching unread notifications for user: {}", userEmail);
        List<NotificationDTO> notifications = notificationService.getUnreadNotifications(userEmail);
        return ResponseEntity.ok(notifications);
    }

    /**
     * Get unread count for the current user
     */
    @GetMapping("/unread/count")
    public ResponseEntity<Map<String, Long>> getUnreadCount(
            @RequestParam(required = false) String userEmail) {

        if (userEmail == null || userEmail.isBlank()) {
            logger.warn("User email not provided for unread count");
            return ResponseEntity.badRequest().build();
        }

        logger.debug("Fetching unread count for user: {}", userEmail);
        long count = notificationService.getUnreadCount(userEmail);
        return ResponseEntity.ok(Map.of("count", count));
    }

    /**
     * Mark a specific notification as read
     */
    @PutMapping("/{notificationId}/read")
    public ResponseEntity<Void> markAsRead(
            @PathVariable Long notificationId,
            @RequestParam(required = false) String userEmail) {

        if (userEmail == null || userEmail.isBlank()) {
            logger.warn("User email not provided for marking notification as read");
            return ResponseEntity.badRequest().build();
        }

        logger.debug("Marking notification {} as read for user {}", notificationId, userEmail);
        boolean success = notificationService.markAsRead(notificationId, userEmail);

        if (success) {
            return ResponseEntity.ok().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    /**
     * Mark all notifications as read for the current user
     */
    @PutMapping("/read-all")
    public ResponseEntity<Map<String, Integer>> markAllAsRead(
            @RequestParam(required = false) String userEmail) {

        if (userEmail == null || userEmail.isBlank()) {
            logger.warn("User email not provided for marking all as read");
            return ResponseEntity.badRequest().build();
        }

        logger.debug("Marking all notifications as read for user {}", userEmail);
        int updated = notificationService.markAllAsRead(userEmail);
        return ResponseEntity.ok(Map.of("updated", updated));
    }
}
