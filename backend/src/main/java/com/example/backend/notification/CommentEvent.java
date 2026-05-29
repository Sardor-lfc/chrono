package com.example.backend.notification;

import java.util.List;

public interface CommentEvent {
    Long id();
    String content();
    String authorName();
    String authorAvatar();
    String parentAuthorName();
    List<String> mentions();
    Commentable target();
}
