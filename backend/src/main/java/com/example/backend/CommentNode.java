package com.example.backend;

import java.time.LocalDateTime;
import java.util.List;

public interface CommentNode<T extends CommentNode<T>> {
    Long getId();
    Long getParentId();
    LocalDateTime getCreatedAt();
    List<T> getReplies();
    void setReplies(List<T> replies);
}
