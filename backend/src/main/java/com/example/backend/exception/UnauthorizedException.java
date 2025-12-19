package com.example.backend.exception;

/**
 * Thrown when user is not authenticated or token is invalid.
 * Results in HTTP 401 response.
 */
public class UnauthorizedException extends RuntimeException {

    public UnauthorizedException(String message) {
        super(message);
    }

    public UnauthorizedException() {
        super("Authentication required");
    }
}
