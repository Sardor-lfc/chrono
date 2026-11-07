package com.example.backend;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

public final class CommentThreads {

    private static final Logger logger = LoggerFactory.getLogger(CommentThreads.class);

    private CommentThreads() {}

    // takes a flat, oldest-first list and nests every reply under its parent
    public static <T extends CommentNode<T>> List<T> build(List<T> flat) {
        Map<Long, T> byId = new LinkedHashMap<>();
        flat.forEach(c -> byId.put(c.getId(), c));

        List<T> roots = new ArrayList<>();
        for (T comment : flat) {
            if (comment.getParentId() == null) {
                roots.add(comment);
                continue;
            }
            T parent = byId.get(comment.getParentId());
            if (parent != null) {
                parent.getReplies().add(comment);
            } else {
                logger.warn("Parent comment {} not found for comment {}", comment.getParentId(), comment.getId());
            }
        }

        roots.forEach(CommentThreads::sortReplies);
        return roots;
    }

    private static <T extends CommentNode<T>> void sortReplies(T comment) {
        if (comment.getReplies() == null || comment.getReplies().isEmpty()) return;

        List<T> sorted = comment.getReplies().stream()
            .sorted((a, b) -> a.getCreatedAt().compareTo(b.getCreatedAt()))
            .collect(Collectors.toList());
        comment.setReplies(sorted);
        sorted.forEach(CommentThreads::sortReplies);
    }
}
