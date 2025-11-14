package com.example.backend;

import com.example.backend.notification.NotificationService;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/projects/{projectId}/comments")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class ProjectCommentController {

    private static final Logger logger = LoggerFactory.getLogger(ProjectCommentController.class);
    private final ProjectCommentRepository commentRepository;
    private final ProjectEntryRepository projectEntryRepository;
    private final NotificationService notificationService;

    public ProjectCommentController(ProjectCommentRepository commentRepository,
                                    ProjectEntryRepository projectEntryRepository,
                                    NotificationService notificationService) {
        this.commentRepository = commentRepository;
        this.projectEntryRepository = projectEntryRepository;
        this.notificationService = notificationService;
    }

    @GetMapping
    public ResponseEntity<List<ProjectCommentDTO>> getComments(@PathVariable Long projectId) {
        logger.debug("Fetching comments for project {}", projectId);

        List<ProjectComment> comments = commentRepository.findByProjectIdOrderByCreatedAtAsc(projectId);
        Map<Long, ProjectCommentDTO> dtoMap = new LinkedHashMap<>();

        // Convert entities to DTOs first
        for (ProjectComment comment : comments) {
            ProjectCommentDTO dto = convertToDto(comment);
            dtoMap.put(comment.getId(), dto);
        }

        // Construct comment hierarchy
        List<ProjectCommentDTO> rootComments = new ArrayList<>();
        for (ProjectComment comment : comments) {
            ProjectCommentDTO dto = dtoMap.get(comment.getId());
            ProjectComment parent = comment.getParent();

            if (parent != null) {
                ProjectCommentDTO parentDto = dtoMap.get(parent.getId());
                if (parentDto != null) {
                    parentDto.getReplies().add(dto);
                } else {
                    logger.warn("Parent comment {} not found for comment {}", parent.getId(), comment.getId());
                }
            } else {
                rootComments.add(dto);
            }
        }

        // Ensure replies are in chronological order
        rootComments.forEach(this::sortRepliesRecursively);

        return ResponseEntity.ok(rootComments);
    }

    @PostMapping
    public ResponseEntity<ProjectCommentDTO> addComment(@PathVariable Long projectId,
                                                        @RequestBody ProjectCommentRequest request) {
        logger.debug("Adding comment to project {} with parent {}", projectId, request.getParentId());

        Optional<ProjectEntry> projectOpt = projectEntryRepository.findById(projectId);
        if (projectOpt.isEmpty()) {
            logger.warn("Attempted to add comment to non-existent project {}", projectId);
            return ResponseEntity.notFound().build();
        }

        ProjectComment comment = new ProjectComment();
        comment.setProject(projectOpt.get());
        comment.setContent(request.getContent());
        comment.setAuthorName(Optional.ofNullable(request.getAuthorName()).orElse("Unknown User"));
        comment.setAuthorRole(request.getAuthorRole());
        comment.setAuthorAvatar(request.getAuthorAvatar());

        if (request.getMentions() != null) {
            comment.setMentions(request.getMentions());
        }

        if (request.getParentId() != null) {
            Optional<ProjectComment> parentOpt = commentRepository.findById(request.getParentId());
            if (parentOpt.isEmpty() || !parentOpt.get().getProject().getId().equals(projectId)) {
                logger.warn("Invalid parent comment {} for project {}", request.getParentId(), projectId);
                return ResponseEntity.badRequest().build();
            }
            comment.setParent(parentOpt.get());
        }

        ProjectComment saved = commentRepository.save(comment);
        ProjectCommentDTO dto = convertToDto(saved);

        // Create notifications for this comment
        try {
            notificationService.createProjectCommentNotifications(saved, request.getAuthorName());
        } catch (Exception e) {
            logger.error("Failed to create notifications for comment {}", saved.getId(), e);
            // Don't fail the comment creation if notifications fail
        }

        return ResponseEntity.ok(dto);
    }

    @DeleteMapping("/{commentId}")
    public ResponseEntity<Void> deleteComment(@PathVariable Long projectId,
                                              @PathVariable Long commentId) {
        logger.debug("Deleting comment {} from project {}", commentId, projectId);

        Optional<ProjectComment> commentOpt = commentRepository.findByIdAndProjectId(commentId, projectId);
        if (commentOpt.isEmpty()) {
            logger.warn("Attempted to delete non-existent comment {} for project {}", commentId, projectId);
            return ResponseEntity.notFound().build();
        }

        commentRepository.delete(commentOpt.get());
        return ResponseEntity.noContent().build();
    }

    private ProjectCommentDTO convertToDto(ProjectComment comment) {
        ProjectCommentDTO dto = new ProjectCommentDTO();
        dto.setId(comment.getId());
        dto.setProjectId(comment.getProject().getId());
        dto.setParentId(comment.getParent() != null ? comment.getParent().getId() : null);
        dto.setContent(comment.getContent());
        dto.setAuthorName(comment.getAuthorName());
        dto.setAuthorRole(comment.getAuthorRole());
        dto.setAuthorAvatar(comment.getAuthorAvatar());
        dto.setMentions(comment.getMentions() != null
            ? new ArrayList<>(comment.getMentions())
            : new ArrayList<>());
        dto.setLikes(comment.getLikes());
        dto.setLiked(comment.isLiked());
        dto.setCreatedAt(comment.getCreatedAt());
        dto.setUpdatedAt(comment.getUpdatedAt());
        dto.setReplies(new ArrayList<>());
        return dto;
    }

    private void sortRepliesRecursively(ProjectCommentDTO comment) {
        if (comment.getReplies() == null || comment.getReplies().isEmpty()) {
            return;
        }

        List<ProjectCommentDTO> sortedReplies = comment.getReplies().stream()
            .sorted((a, b) -> a.getCreatedAt().compareTo(b.getCreatedAt()))
            .collect(Collectors.toList());

        comment.setReplies(sortedReplies);
        sortedReplies.forEach(this::sortRepliesRecursively);
    }
}

