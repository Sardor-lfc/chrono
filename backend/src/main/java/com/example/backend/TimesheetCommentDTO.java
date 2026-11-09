package com.example.backend;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

public class TimesheetCommentDTO implements CommentNode<TimesheetCommentDTO> {
    private Long id;
    private Long timesheetId;
    private Long parentId;
    private String content;
    private String authorName;
    private String authorRole;
    private String authorAvatar;
    private List<String> mentions = new ArrayList<>();
    private int likes;
    private boolean liked;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<TimesheetCommentDTO> replies = new ArrayList<>();

    public static TimesheetCommentDTO fromEntity(TimesheetComment comment) {
        TimesheetCommentDTO dto = new TimesheetCommentDTO();
        dto.setId(comment.getId());
        dto.setTimesheetId(comment.getTimesheet().getId());
        dto.setParentId(comment.getParent() != null ? comment.getParent().getId() : null);
        dto.setContent(comment.getContent());
        dto.setAuthorName(comment.getAuthorName());
        dto.setAuthorRole(comment.getAuthorRole());
        dto.setAuthorAvatar(comment.getAuthorAvatar());
        dto.setMentions(comment.getMentions() != null ? new ArrayList<>(comment.getMentions()) : new ArrayList<>());
        dto.setLikes(comment.getLikes());
        dto.setLiked(comment.isLiked());
        dto.setCreatedAt(comment.getCreatedAt());
        dto.setUpdatedAt(comment.getUpdatedAt());
        return dto;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getTimesheetId() {
        return timesheetId;
    }

    public void setTimesheetId(Long timesheetId) {
        this.timesheetId = timesheetId;
    }

    public Long getParentId() {
        return parentId;
    }

    public void setParentId(Long parentId) {
        this.parentId = parentId;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }

    public String getAuthorName() {
        return authorName;
    }

    public void setAuthorName(String authorName) {
        this.authorName = authorName;
    }

    public String getAuthorRole() {
        return authorRole;
    }

    public void setAuthorRole(String authorRole) {
        this.authorRole = authorRole;
    }

    public String getAuthorAvatar() {
        return authorAvatar;
    }

    public void setAuthorAvatar(String authorAvatar) {
        this.authorAvatar = authorAvatar;
    }

    public List<String> getMentions() {
        return mentions;
    }

    public void setMentions(List<String> mentions) {
        this.mentions = mentions;
    }

    public int getLikes() {
        return likes;
    }

    public void setLikes(int likes) {
        this.likes = likes;
    }

    public boolean isLiked() {
        return liked;
    }

    public void setLiked(boolean liked) {
        this.liked = liked;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    public List<TimesheetCommentDTO> getReplies() {
        return replies;
    }

    public void setReplies(List<TimesheetCommentDTO> replies) {
        this.replies = replies;
    }
}
