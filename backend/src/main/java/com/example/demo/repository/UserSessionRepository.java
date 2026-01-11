package com.example.demo.repository;

import com.example.demo.model.UserSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface UserSessionRepository extends JpaRepository<UserSession, Long> {
    
    List<UserSession> findByUserIdAndRevokedFalse(Long userId);
    
    Optional<UserSession> findBySessionIdAndRevokedFalse(String sessionId);

    // Prefer a deterministic single result to avoid NonUniqueResultException when duplicates exist
    Optional<UserSession> findTopByUserIdAndDeviceAndBrowserAndRevokedFalseOrderByLastActiveAtDesc(
            Long userId, String device, String browser);

    // Fetch all matching active sessions for duplicate cleanup
    List<UserSession> findAllByUserIdAndDeviceAndBrowserAndRevokedFalse(Long userId, String device, String browser);
    
    @Modifying
    @Transactional
    @Query("UPDATE UserSession s SET s.revoked = true WHERE s.sessionId = :sessionId")
    void revokeSession(String sessionId);
    
    @Modifying
    @Transactional
    @Query("UPDATE UserSession s SET s.revoked = true WHERE s.userId = :userId AND s.sessionId != :currentSessionId")
    void revokeAllOtherSessions(Long userId, String currentSessionId);
    
    @Modifying
    @Transactional
    @Query("UPDATE UserSession s SET s.lastActiveAt = :lastActive WHERE s.sessionId = :sessionId")
    void updateLastActive(String sessionId, LocalDateTime lastActive);
    
    @Modifying
    @Transactional
    @Query("DELETE FROM UserSession s WHERE s.lastActiveAt < :cutoffDate OR s.revoked = true")
    void cleanupOldSessions(LocalDateTime cutoffDate);

    void deleteByUserId(Long userId);
}