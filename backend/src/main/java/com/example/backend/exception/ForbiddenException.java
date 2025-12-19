package com.example.backend.exception;

/**
 * Thrown when user is authenticated but not allowed to access a resource.
 * Results in HTTP 403 response.
 */
public class ForbiddenException extends RuntimeException {

    public ForbiddenException(String message) {
        super(message);
    }

    public ForbiddenException() {
        super("You don't have permission to access this resource");
    }
}
