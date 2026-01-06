package com.example.backend.planning.exception;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

@RestControllerAdvice(basePackages = "com.example.backend.planning")
public class PlanningTaskExceptionHandler {

    private static final Logger logger = LoggerFactory.getLogger(PlanningTaskExceptionHandler.class);

    @ExceptionHandler(PlanningTaskException.class)
    public ResponseEntity<Map<String, Object>> handlePlanningTaskException(PlanningTaskException ex) {
        logger.error("Planning task error: {} - {}", ex.getErrorCode(), ex.getMessage());

        Map<String, Object> response = new HashMap<>();
        response.put("error", ex.getErrorCode().name());
        response.put("message", ex.getMessage());
        response.put("timestamp", LocalDateTime.now().toString());

        return ResponseEntity.status(ex.getHttpStatus()).body(response);
    }
}
