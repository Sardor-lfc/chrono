package com.example.demo.service;

import com.example.demo.repository.UserSessionRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.dao.DataAccessException;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;

@Service
public class TokenRevocationService {

    private static final Logger log = LoggerFactory.getLogger(TokenRevocationService.class);

    private final StringRedisTemplate redis;
    private final UserSessionRepository sessions;
    private final Duration keepFor;

    public TokenRevocationService(StringRedisTemplate redis,
                                  UserSessionRepository sessions,
                                  @Value("${jwt.expiration:86400000}") long jwtExpiration) {
        this.redis = redis;
        this.sessions = sessions;
        this.keepFor = Duration.ofMillis(jwtExpiration);
    }

    public void revoke(String sessionId) {
        try {
            redis.opsForValue().set("revoked-session:" + sessionId, "1", keepFor);
        } catch (DataAccessException err) {
            log.error("Could not mark session {} as revoked in Redis: {}", sessionId, err.getMessage());
        }
    }

    public boolean isRevoked(String sessionId) {
        try {
            return Boolean.TRUE.equals(redis.hasKey("revoked-session:" + sessionId));
        } catch (DataAccessException err) {
            log.warn("Redis unavailable, checking session {} in the database: {}", sessionId, err.getMessage());
            return sessions.findBySessionIdAndRevokedFalse(sessionId).isEmpty();
        }
    }
}
