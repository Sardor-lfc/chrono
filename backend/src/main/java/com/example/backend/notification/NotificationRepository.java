package com.example.backend.notification;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {

    // Get all notifications for a user, ordered by most recent first
    List<Notification> findByUserEmailOrderByCreatedAtDesc(String userEmail);

    // Everything raised since the last digest went out
    List<Notification> findByUserEmailAndCreatedAtAfterOrderByCreatedAtDesc(String userEmail, LocalDateTime since);

    // Get unread notifications for a user
    List<Notification> findByUserEmailAndReadFalseOrderByCreatedAtDesc(String userEmail);

    // Count unread notifications for a user
    long countByUserEmailAndReadFalse(String userEmail);

    // Mark a specific notification as read
    @Modifying
    @Query("UPDATE Notification n SET n.read = true, n.readAt = CURRENT_TIMESTAMP WHERE n.id = :notificationId AND n.userEmail = :userEmail")
    int markAsRead(@Param("notificationId") Long notificationId, @Param("userEmail") String userEmail);

    // Mark all notifications as read for a user
    @Modifying
    @Query("UPDATE Notification n SET n.read = true, n.readAt = CURRENT_TIMESTAMP WHERE n.userEmail = :userEmail AND n.read = false")
    int markAllAsRead(@Param("userEmail") String userEmail);

    void deleteByUserEmail(String userEmail);
}
