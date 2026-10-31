package com.example.demo.service;

import com.example.backend.exception.RateLimitExceededException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataAccessException;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.script.DefaultRedisScript;
import org.springframework.data.redis.core.script.RedisScript;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.List;

@Service
public class RateLimitService {

    private static final Logger logger = LoggerFactory.getLogger(RateLimitService.class);

    private static final int LOGIN_LIMIT = 5;
    private static final Duration LOGIN_WINDOW = Duration.ofMinutes(1);

    private static final int REGISTER_LIMIT = 5;
    private static final Duration REGISTER_WINDOW = Duration.ofHours(1);

    private static final int TWO_FA_LIMIT = 5;
    private static final Duration TWO_FA_WINDOW = Duration.ofMinutes(1);

    private static final int AI_LIMIT = 20;
    private static final Duration AI_WINDOW = Duration.ofMinutes(10);

    private static final int PORTAL_LIMIT = 60;
    private static final Duration PORTAL_WINDOW = Duration.ofMinutes(1);

    private static final RedisScript<Long> INCREMENT = new DefaultRedisScript<>(
            "local count = redis.call('INCR', KEYS[1]) "
                    + "if count == 1 then redis.call('PEXPIRE', KEYS[1], ARGV[1]) end "
                    + "return count",
            Long.class);

    private final StringRedisTemplate redis;

    public RateLimitService(StringRedisTemplate redis) {
        this.redis = redis;
    }

    public RateLimitResult checkLoginAttempt(String ipAddress, String email) {
        return hit(loginKey(ipAddress, email), LOGIN_LIMIT, LOGIN_WINDOW, "login");
    }

    public void recordFailedLogin(String ipAddress, String email) {
        safeIncrement(loginKey(ipAddress, email), LOGIN_WINDOW);
    }

    public void resetLoginLimit(String ipAddress, String email) {
        reset(loginKey(ipAddress, email));
    }

    public RateLimitResult checkRegistrationAttempt(String ipAddress) {
        return hit("rate:register:" + ipAddress, REGISTER_LIMIT, REGISTER_WINDOW, "registration");
    }

    public RateLimitResult checkTwoFaAttempt(String email) {
        return hit(twoFaKey(email), TWO_FA_LIMIT, TWO_FA_WINDOW, "2FA");
    }

    public void recordFailedTwoFa(String email) {
        safeIncrement(twoFaKey(email), TWO_FA_WINDOW);
    }

    public void resetTwoFaLimit(String email) {
        reset(twoFaKey(email));
    }

    public void enforceAiLimit(String email) {
        RateLimitResult result = hit("rate:ai:" + normalise(email), AI_LIMIT, AI_WINDOW, "AI");
        if (!result.isAllowed()) {
            throw new RateLimitExceededException(
                "Too many AI requests. Please wait a few minutes and try again.",
                result.getRetryAfterSeconds(),
                "ai"
            );
        }
    }

    public void enforcePortalLimit(String ipAddress) {
        RateLimitResult result = hit("rate:portal:" + ipAddress, PORTAL_LIMIT, PORTAL_WINDOW, "portal");
        if (!result.isAllowed()) {
            throw new RateLimitExceededException(
                "Too many requests. Please slow down.",
                result.getRetryAfterSeconds(),
                "portal"
            );
        }
    }

    private String loginKey(String ipAddress, String email) {
        return "rate:login:" + ipAddress + ":" + normalise(email);
    }

    private String twoFaKey(String email) {
        return "rate:2fa:" + normalise(email);
    }

    private String normalise(String email) {
        return email != null ? email.toLowerCase() : "unknown";
    }

    private RateLimitResult hit(String key, int limit, Duration window, String type) {
        try {
            long count = increment(key, window);
            if (count <= limit) {
                return RateLimitResult.allowed(limit - count);
            }

            Long ttl = redis.getExpire(key);
            long waitSeconds = ttl != null && ttl > 0 ? ttl : 1;
            logger.warn("{} rate limit exceeded for key: {}, wait: {}s", type, key, waitSeconds);
            return RateLimitResult.blocked(waitSeconds);
        } catch (DataAccessException err) {
            logger.error("Redis unavailable, letting {} request through: {}", type, err.getMessage());
            return RateLimitResult.allowed(limit);
        }
    }

    private long increment(String key, Duration window) {
        Long count = redis.execute(INCREMENT, List.of(key), String.valueOf(window.toMillis()));
        return count != null ? count : 0;
    }

    private void safeIncrement(String key, Duration window) {
        try {
            increment(key, window);
        } catch (DataAccessException err) {
            logger.error("Redis unavailable, could not record failure for {}: {}", key, err.getMessage());
        }
    }

    private void reset(String key) {
        try {
            redis.delete(key);
        } catch (DataAccessException err) {
            logger.error("Redis unavailable, could not reset {}: {}", key, err.getMessage());
        }
    }

    public static class RateLimitResult {
        private final boolean allowed;
        private final long remainingTokens;
        private final long retryAfterSeconds;

        private RateLimitResult(boolean allowed, long remainingTokens, long retryAfterSeconds) {
            this.allowed = allowed;
            this.remainingTokens = remainingTokens;
            this.retryAfterSeconds = retryAfterSeconds;
        }

        public static RateLimitResult allowed(long remaining) {
            return new RateLimitResult(true, remaining, 0);
        }

        public static RateLimitResult blocked(long retryAfter) {
            return new RateLimitResult(false, 0, retryAfter);
        }

        public boolean isAllowed() {
            return allowed;
        }

        public long getRemainingTokens() {
            return remainingTokens;
        }

        public long getRetryAfterSeconds() {
            return retryAfterSeconds;
        }
    }
}
