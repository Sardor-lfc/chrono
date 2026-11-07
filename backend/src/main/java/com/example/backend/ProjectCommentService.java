package com.example.backend;

import com.example.backend.exception.BadRequestException;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.notification.NotificationService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class ProjectCommentService {

    private static final Logger logger = LoggerFactory.getLogger(ProjectCommentService.class);

    private final ProjectCommentRepository comments;
    private final ProjectEntryRepository projects;
    private final NotificationService notifications;

    public ProjectCommentService(ProjectCommentRepository comments,
                                 ProjectEntryRepository projects,
                                 NotificationService notifications) {
        this.comments = comments;
        this.projects = projects;
        this.notifications = notifications;
    }

    // mentions are lazy and open-in-view is off, so map inside a transaction
    @Transactional(readOnly = true)
    public List<ProjectCommentDTO> thread(Long projectId) {
        return CommentThreads.build(comments.findByProjectIdOrderByCreatedAtAsc(projectId).stream()
            .map(ProjectCommentDTO::fromEntity)
            .collect(Collectors.toList()));
    }

    public ProjectCommentDTO add(Long projectId, ProjectCommentRequest request) {
        ProjectEntry project = projects.findById(projectId)
            .orElseThrow(() -> new ResourceNotFoundException("Project", "id", projectId));

        ProjectComment comment = new ProjectComment();
        comment.setProject(project);
        comment.setContent(request.getContent());
        comment.setAuthorName(Optional.ofNullable(request.getAuthorName()).orElse("Unknown User"));
        comment.setAuthorRole(request.getAuthorRole());
        comment.setAuthorAvatar(request.getAuthorAvatar());
        if (request.getMentions() != null) {
            comment.setMentions(request.getMentions());
        }

        if (request.getParentId() != null) {
            ProjectComment parent = comments.findById(request.getParentId())
                .filter(p -> p.getProject().getId().equals(projectId))
                .orElseThrow(() -> new BadRequestException("parentId", "Invalid parent comment for this project"));
            comment.setParent(parent);
        }

        ProjectComment saved = comments.save(comment);
        try {
            notifications.createCommentNotifications(saved, request.getAuthorName());
        } catch (Exception err) {
            logger.error("Failed to create notifications for comment {}", saved.getId(), err);
        }
        return ProjectCommentDTO.fromEntity(saved);
    }

    public boolean delete(Long projectId, Long commentId) {
        Optional<ProjectComment> comment = comments.findByIdAndProjectId(commentId, projectId);
        comment.ifPresent(comments::delete);
        return comment.isPresent();
    }
}
