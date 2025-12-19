package com.example.backend.exception;

import java.util.HashMap;
import java.util.Map;

/**
 * Thrown when input validation fails.
 * Can hold multiple field errors.
 * Results in HTTP 400 response with detailed field errors.
 */
public class ValidationException extends RuntimeException {

    private Map<String, String> errors = new HashMap<>();

    public ValidationException(String message) {
        super(message);
    }

    public ValidationException(String field, String message) {
        super("Validation failed");
        this.errors.put(field, message);
    }

    public ValidationException addError(String field, String message) {
        this.errors.put(field, message);
        return this;
    }

    public Map<String, String> getErrors() {
        return errors;
    }
}
