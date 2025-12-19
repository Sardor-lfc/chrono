package com.example.backend.exception;

/**
 * Thrown when there's a conflict with existing data (duplicates, etc).
 * Results in HTTP 409 response.
 */
public class ConflictException extends RuntimeException {

    private String conflictingField;

    public ConflictException(String message) {
        super(message);
    }

    public ConflictException(String field, String message) {
        super(message);
        this.conflictingField = field;
    }

    public String getConflictingField() {
        return conflictingField;
    }
}
