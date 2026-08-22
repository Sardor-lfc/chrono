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

// token bucket per caller, kept in Caffeine so idle keys drop out instead of growng forever.
@Service
public class RateLimitService {

    private static final Logger logger = LoggerFactory.getLogger(RateLimitService.class);

    private static final int LOGIN_LIMIT = 5;
    private static final Duration LOGIN_WINDOW = Duration.ofMinutes(1);

    private static final int REGISTER_LIMIT = 5;
    private static final Duration REGISTER_WINDOW = Duration.ofHours(1);

    private static final int TWO_FA_LIMIT = 5;
    private static final Duration TWO_FA_WINDOW = Duration.ofMinutes(1);

    private final Cache<String, Bucket> loginBuckets;
    private final Cache<String, Bucket> registerBuckets;
    private final Cache<String, Bucket> twoFaBuckets;

    public RateLimitService() {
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

    // keyed on IP and email together, otherwise one noisy address locks out everyone behind it
    public RateLimitResult checkLoginAttempt(String ipAddress, String email) {
        String key = loginKey(ipAddress, email);
        Bucket bucket = loginBuckets.get(key, k -> createLoginBucket());
        return tryConsume(bucket, key, "login");
    }

    // a failure burns a second token so guessng costs twice as much as a real sign in
    public void recordFailedLogin(String ipAddress, String email) {
        String key = loginKey(ipAddress, email);
        Bucket bucket = loginBuckets.get(key, k -> createLoginBucket());
        bucket.tryConsume(1);
        logger.debug("Recorded failed login for key: {}", key);
    }

    public void resetLoginLimit(String ipAddress, String email) {
        String key = loginKey(ipAddress, email);
        loginBuckets.invalidate(key);
        logger.debug("Reset login rate limit for key: {}", key);
    }

    // no account exists yet at this point so IP is all we have to key on
    public RateLimitResult checkRegistrationAttempt(String ipAddress) {
        String key = "register:" + ipAddress;
        Bucket bucket = registerBuckets.get(key, k -> createRegisterBucket());
        return tryConsume(bucket, key, "registration");
    }

    // keyed on email not IP, a six digit code is worth brute forcng from anywhere
    public RateLimitResult checkTwoFaAttempt(String email) {
        String key = twoFaKey(email);
        Bucket bucket = twoFaBuckets.get(key, k -> createTwoFaBucket());
        return tryConsume(bucket, key, "2FA");
    }

    public void recordFailedTwoFa(String email) {
        String key = twoFaKey(email);
        Bucket bucket = twoFaBuckets.get(key, k -> createTwoFaBucket());
        bucket.tryConsume(1);
        logger.debug("Recorded failed 2FA for key: {}", key);
    }

    public void resetTwoFaLimit(String email) {
        twoFaBuckets.invalidate(twoFaKey(email));
        logger.debug("Reset 2FA rate limit for: {}", email);
    }

    private String loginKey(String ipAddress, String email) {
        return "login:" + ipAddress + ":" + normalise(email);
    }

    private String twoFaKey(String email) {
        return "2fa:" + normalise(email);
    }

    private String normalise(String email) {
        return email != null ? email.toLowerCase() : "unknown";
    }

    private RateLimitResult tryConsume(Bucket bucket, String key, String type) {
        ConsumptionProbe probe = bucket.tryConsumeAndReturnRemaining(1);

        if (probe.isConsumed()) {
            logger.debug("{} allowed for key: {}, remaining: {}", type, key, probe.getRemainingTokens());
            return RateLimitResult.allowed(probe.getRemainingTokens());
        }

        long waitSeconds = probe.getNanosToWaitForRefill() / 1_000_000_000;
        logger.warn("{} rate limit exceeded for key: {}, wait: {}s", type, key, waitSeconds);
        return RateLimitResult.blocked(waitSeconds);
    }

    private Bucket createLoginBucket() {
        return bucketOf(LOGIN_LIMIT, LOGIN_WINDOW);
    }

    private Bucket createRegisterBucket() {
        return bucketOf(REGISTER_LIMIT, REGISTER_WINDOW);
    }

    private Bucket createTwoFaBucket() {
        return bucketOf(TWO_FA_LIMIT, TWO_FA_WINDOW);
    }

    private Bucket bucketOf(int limit, Duration window) {
        return Bucket.builder()
            .addLimit(Bandwidth.builder()
                .capacity(limit)
                .refillGreedy(limit, window)
                .build())
            .build();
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
