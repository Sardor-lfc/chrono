package com.example.backend.planning.exception;

import org.springframework.http.HttpStatus;

/**
 * Custom exception for planning task operations.
 * Includes error codes for specific validation failures.
 */
public class PlanningTaskException extends RuntimeException {

    private final ErrorCode errorCode;
    private final HttpStatus httpStatus;

    public PlanningTaskException(ErrorCode errorCode, String message) {
        super(message);
        this.errorCode = errorCode;
        this.httpStatus = errorCode.getHttpStatus();
    }

    public PlanningTaskException(ErrorCode errorCode) {
        super(errorCode.getDefaultMessage());
        this.errorCode = errorCode;
        this.httpStatus = errorCode.getHttpStatus();
    }

    public ErrorCode getErrorCode() {
        return errorCode;
    }

    public HttpStatus getHttpStatus() {
        return httpStatus;
    }

    /**
     * Error codes for planning task validation failures.
     */
    public enum ErrorCode {
        TASK_NOT_FOUND("Task not found", HttpStatus.NOT_FOUND),
        PROJECT_NOT_FOUND("Project not found", HttpStatus.NOT_FOUND),
        PARENT_NOT_FOUND("Parent task not found", HttpStatus.NOT_FOUND),
        CIRCULAR_DEPENDENCY("Adding this dependency would create a cycle", HttpStatus.BAD_REQUEST),
        SELF_DEPENDENCY("A task cannot depend on itself", HttpStatus.BAD_REQUEST),
        CROSS_PROJECT_DEPENDENCY("Dependencies between tasks in different projects are not allowed", HttpStatus.BAD_REQUEST),
        INVALID_PARENT("Parent task must be in the same project", HttpStatus.BAD_REQUEST),
        INVALID_ESTIMATE("Estimated hours must be zero or positive", HttpStatus.BAD_REQUEST),
        DATE_CONFLICT("Start date cannot be before dependency end dates", HttpStatus.BAD_REQUEST),
        HAS_CHILDREN("Cannot delete task with subtasks. Delete subtasks first or move them.", HttpStatus.BAD_REQUEST),
        HAS_DEPENDENTS("Cannot delete task that other tasks depend on. Remove dependencies first.", HttpStatus.BAD_REQUEST);

        private final String defaultMessage;
        private final HttpStatus httpStatus;

        ErrorCode(String defaultMessage, HttpStatus httpStatus) {
            this.defaultMessage = defaultMessage;
            this.httpStatus = httpStatus;
        }

        public String getDefaultMessage() {
            return defaultMessage;
        }

        public HttpStatus getHttpStatus() {
            return httpStatus;
        }
    }
}
