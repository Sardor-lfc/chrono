package com.example.backend.notification;

public interface Commentable {
    String entityType();
    Long entityId();
    String displayLabel();
}
