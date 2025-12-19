package com.example.backend.exception;

/**
 * Thrown when client sends invalid data or parameters.
 * Results in HTTP 400 response.
 */
public class BadRequestException extends RuntimeException {

    private String field;

    public BadRequestException(String message) {
        super(message);
    }

    public BadRequestException(String field, String message) {
        super(message);
        this.field = field;
    }

    public String getField() {
        return field;
    }
}
