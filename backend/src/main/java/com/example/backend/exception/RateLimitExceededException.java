package com.example.backend.exception;

/**
 * Thrown when a user exceeds the rate limit for an endpoint.
 * Results in HTTP 429 (Too Many Requests) response.
 */
public class RateLimitExceededException extends RuntimeException {

    private final long retryAfterSeconds;
    private final String limitType;

    public RateLimitExceededException(String message, long retryAfterSeconds, String limitType) {
        super(message);
        this.retryAfterSeconds = retryAfterSeconds;
        this.limitType = limitType;
    }

    public RateLimitExceededException(String message, long retryAfterSeconds) {
        this(message, retryAfterSeconds, "general");
    }

    public long getRetryAfterSeconds() {
        return retryAfterSeconds;
    }

    public String getLimitType() {
        return limitType;
    }
}
