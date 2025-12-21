package com.example.demo.service;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.ConsumptionProbe;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.concurrent.TimeUnit;

/**
 * Rate limiting service using the token bucket algorithm (Bucket4j).
 *
 * Each user/IP gets their own bucket of tokens. When they make a request,
 * we try to take a token. If no tokens left, they get a 429.
 * Tokens refill automatically over time.
 */
@Service
public class RateLimitService {

    private static final Logger logger = LoggerFactory.getLogger(RateLimitService.class);

    // Login: 5 attempts per minute per IP+email combo
    private static final int LOGIN_LIMIT = 5;
    private static final Duration LOGIN_WINDOW = Duration.ofMinutes(1);

    // Registration: 5 attempts per hour per IP
    private static final int REGISTER_LIMIT = 5;
    private static final Duration REGISTER_WINDOW = Duration.ofHours(1);

    // 2FA verification: 5 attempts per minute per email
    // (same as login since it's part of auth flow)
    private static final int TWO_FA_LIMIT = 5;
    private static final Duration TWO_FA_WINDOW = Duration.ofMinutes(1);

    // Caffeine cache stores the rate limit buckets
    // Buckets expire after 1 hour of no use to prevent memory leaks
    private final Cache<String, Bucket> loginBuckets;
    private final Cache<String, Bucket> registerBuckets;
    private final Cache<String, Bucket> twoFaBuckets;

    public RateLimitService() {
        // Create separate caches for each endpoint type
        this.loginBuckets = Caffeine.newBuilder()
            .expireAfterAccess(1, TimeUnit.HOURS)
            .maximumSize(100_000)
            .build();

        this.registerBuckets = Caffeine.newBuilder()
            .expireAfterAccess(2, TimeUnit.HOURS)
            .maximumSize(50_000)
            .build();

        this.twoFaBuckets = Caffeine.newBuilder()
            .expireAfterAccess(1, TimeUnit.HOURS)
            .maximumSize(50_000)
            .build();
    }

    /**
     * Check if a login attempt is allowed.
     * Key is a combo of IP + email for better protection.
     */
    public RateLimitResult checkLoginAttempt(String ipAddress, String email) {
        String key = "login:" + ipAddress + ":" + (email != null ? email.toLowerCase() : "unknown");
        Bucket bucket = loginBuckets.get(key, k -> createLoginBucket());
        return tryConsume(bucket, key, "login");
    }

    /**
     * Call this after a failed login to consume an extra token.
     * Failed logins are more aggressively rate limited.
     */
    public void recordFailedLogin(String ipAddress, String email) {
        String key = "login:" + ipAddress + ":" + (email != null ? email.toLowerCase() : "unknown");
        Bucket bucket = loginBuckets.get(key, k -> createLoginBucket());

        // Try to consume another token for the failure
        // This makes failed attempts count more heavily
        bucket.tryConsume(1);
        logger.debug("Recorded failed login for key: {}", key);
    }

    /**
     * Reset the rate limit after a successful login.
     * User proved they're legit, so clear their bucket.
     */
    public void resetLoginLimit(String ipAddress, String email) {
        String key = "login:" + ipAddress + ":" + (email != null ? email.toLowerCase() : "unknown");
        loginBuckets.invalidate(key);
        logger.debug("Reset login rate limit for key: {}", key);
    }

    /**
     * Check if a registration attempt is allowed.
     * Tracked by IP only since we don't have a user yet.
     */
    public RateLimitResult checkRegistrationAttempt(String ipAddress) {
        String key = "register:" + ipAddress;
        Bucket bucket = registerBuckets.get(key, k -> createRegisterBucket());
        return tryConsume(bucket, key, "registration");
    }

    /**
     * Check if a 2FA verification attempt is allowed.
     * Tracked by email to prevent brute-forcing the 6-digit code.
     */
    public RateLimitResult checkTwoFaAttempt(String email) {
        String key = "2fa:" + (email != null ? email.toLowerCase() : "unknown");
        Bucket bucket = twoFaBuckets.get(key, k -> createTwoFaBucket());
        return tryConsume(bucket, key, "2FA");
    }

    /**
     * Record a failed 2FA attempt (consumes extra token).
     */
    public void recordFailedTwoFa(String email) {
        String key = "2fa:" + (email != null ? email.toLowerCase() : "unknown");
        Bucket bucket = twoFaBuckets.get(key, k -> createTwoFaBucket());
        bucket.tryConsume(1);
        logger.debug("Recorded failed 2FA for key: {}", key);
    }

    /**
     * Reset 2FA limit after successful verification.
     */
    public void resetTwoFaLimit(String email) {
        String key = "2fa:" + (email != null ? email.toLowerCase() : "unknown");
        twoFaBuckets.invalidate(key);
        logger.debug("Reset 2FA rate limit for key: {}", key);
    }

    // --- Helper methods ---

    private RateLimitResult tryConsume(Bucket bucket, String key, String type) {
        ConsumptionProbe probe = bucket.tryConsumeAndReturnRemaining(1);

        if (probe.isConsumed()) {
            logger.debug("{} allowed for key: {}, remaining: {}",
                type, key, probe.getRemainingTokens());
            return RateLimitResult.allowed(probe.getRemainingTokens());
        } else {
            long waitSeconds = probe.getNanosToWaitForRefill() / 1_000_000_000;
            logger.warn("{} rate limit exceeded for key: {}, wait: {}s",
                type, key, waitSeconds);
            return RateLimitResult.blocked(waitSeconds);
        }
    }

    private Bucket createLoginBucket() {
        return Bucket.builder()
            .addLimit(Bandwidth.builder()
                .capacity(LOGIN_LIMIT)
                .refillGreedy(LOGIN_LIMIT, LOGIN_WINDOW)
                .build())
            .build();
    }

    private Bucket createRegisterBucket() {
        return Bucket.builder()
            .addLimit(Bandwidth.builder()
                .capacity(REGISTER_LIMIT)
                .refillGreedy(REGISTER_LIMIT, REGISTER_WINDOW)
                .build())
            .build();
    }

    private Bucket createTwoFaBucket() {
        return Bucket.builder()
            .addLimit(Bandwidth.builder()
                .capacity(TWO_FA_LIMIT)
                .refillGreedy(TWO_FA_LIMIT, TWO_FA_WINDOW)
                .build())
            .build();
    }

    /**
     * Result of a rate limit check.
     */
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
