package com.example.demo.service;

import com.example.demo.model.UserSession;
import com.example.demo.repository.UserSessionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class SessionService {
    
    @Autowired
    private UserSessionRepository sessionRepository;

    @Autowired
    private TokenRevocationService tokenRevocation;
    
    public String createOrUpdateSession(Long userId, String device, String browser, 
                                       String ipAddress, String location) {
        // Prefer the most recent matching session to avoid NonUniqueResultException
        Optional<UserSession> existingSession = sessionRepository
                .findTopByUserIdAndDeviceAndBrowserAndRevokedFalseOrderByLastActiveAtDesc(userId, device, browser);

        if (existingSession.isPresent()) {
            // Update existing session
            UserSession session = existingSession.get();
            session.setLastActiveAt(LocalDateTime.now());
            session.setIpAddress(ipAddress);
            session.setLocation(location);
            sessionRepository.save(session);

            // Clean up any other duplicate active sessions for this device/browser
            List<UserSession> duplicates = sessionRepository
                    .findAllByUserIdAndDeviceAndBrowserAndRevokedFalse(userId, device, browser);
            for (UserSession duplicate : duplicates) {
                if (!duplicate.getSessionId().equals(session.getSessionId())) {
                    duplicate.setRevoked(true);
                    sessionRepository.save(duplicate);
                    tokenRevocation.revoke(duplicate.getSessionId());
                }
            }
            return session.getSessionId();
        }

        // Create new session
        String sessionId = UUID.randomUUID().toString();
        UserSession newSession = new UserSession(sessionId, userId, device, browser, ipAddress, location);
        sessionRepository.save(newSession);
        return sessionId;
    }
    
    public List<UserSession> getActiveSessions(Long userId) {
        return sessionRepository.findByUserIdAndRevokedFalse(userId);
    }
    
    // only revoke if the session belongs to this user
    public boolean revokeSession(String sessionId, Long userId) {
        Optional<UserSession> session = sessionRepository.findBySessionIdAndRevokedFalse(sessionId);
        if (session.isPresent() && session.get().getUserId().equals(userId)) {
            sessionRepository.revokeSession(sessionId);
            tokenRevocation.revoke(sessionId);
            return true;
        }
        return false;
    }

    public void revokeAllSessions(Long userId) {
        for (UserSession session : sessionRepository.findByUserIdAndRevokedFalse(userId)) {
            session.setRevoked(true);
            sessionRepository.save(session);
            tokenRevocation.revoke(session.getSessionId());
        }
    }

    public boolean updateLastActive(String sessionId, Long userId) {
        Optional<UserSession> session = sessionRepository.findBySessionIdAndRevokedFalse(sessionId);
        if (session.isPresent() && session.get().getUserId().equals(userId)) {
            sessionRepository.updateLastActive(sessionId, LocalDateTime.now());
            return true;
        }
        return false;
    }
    
    public void revokeAllOtherSessions(Long userId, String currentSessionId) {
        for (UserSession session : sessionRepository.findByUserIdAndRevokedFalse(userId)) {
            if (!session.getSessionId().equals(currentSessionId)) {
                tokenRevocation.revoke(session.getSessionId());
            }
        }
        sessionRepository.revokeAllOtherSessions(userId, currentSessionId);
    }
    
    public boolean isSessionValid(String sessionId) {
        return sessionRepository.findBySessionIdAndRevokedFalse(sessionId).isPresent();
    }
    
    public void cleanupOldSessions() {
        // Remove sessions older than 30 days
        LocalDateTime cutoffDate = LocalDateTime.now().minusDays(30);
        sessionRepository.cleanupOldSessions(cutoffDate);
    }
}