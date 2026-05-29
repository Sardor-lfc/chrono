package com.example.backend;

import com.example.backend.notification.CommentEvent;
import com.example.backend.notification.Commentable;
import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.CascadeType;
import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Index;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(
    name = "project_comments",
    indexes = {
        @Index(name = "idx_project_comments_project", columnList = "project_id"),
        @Index(name = "idx_project_comments_parent", columnList = "parent_id"),
        @Index(name = "idx_project_comments_created_at", columnList = "created_at")
    }
)
public class ProjectComment implements CommentEvent {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "project_id", nullable = false)
    @JsonIgnore
    private ProjectEntry project;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "parent_id")
    @JsonIgnore
    private ProjectComment parent;

    @OneToMany(mappedBy = "parent", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<ProjectComment> replies = new ArrayList<>();

    @Column(nullable = false, columnDefinition = "TEXT")
    private String content;

    @Column(name = "author_name", nullable = false, length = 120)
    private String authorName;

    @Column(name = "author_role", length = 120)
    private String authorRole;

    @Column(name = "author_avatar")
    private String authorAvatar;

    @ElementCollection
    @CollectionTable(
        name = "project_comment_mentions",
        joinColumns = @JoinColumn(name = "comment_id")
    )
    @Column(name = "mention")
    private List<String> mentions = new ArrayList<>();

    @Column(name = "likes_count", nullable = false)
    private int likes = 0;

    @Column(name = "liked_by_current", nullable = false)
    private boolean liked = false;

    @Column(name = "created_at", nullable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        LocalDateTime now = LocalDateTime.now();
        this.createdAt = now;
        this.updatedAt = now;
    }

    @PreUpdate
    protected void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public ProjectEntry getProject() {
        return project;
    }

    public void setProject(ProjectEntry project) {
        this.project = project;
    }

    public ProjectComment getParent() {
        return parent;
    }

    public void setParent(ProjectComment parent) {
        this.parent = parent;
    }

    public List<ProjectComment> getReplies() {
        return replies;
    }

    public void setReplies(List<ProjectComment> replies) {
        this.replies = replies;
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

    @Override
    public Long id() { return id; }

    @Override
    public String content() { return content; }

    @Override
    public String authorName() { return authorName; }

    @Override
    public String authorAvatar() { return authorAvatar; }

    @Override
    public String parentAuthorName() {
        return parent != null ? parent.getAuthorName() : null;
    }

    @Override
    public List<String> mentions() { return mentions; }

    @Override
    public Commentable target() { return project; }
}

