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
@RequestMapping("/api/timesheets/{timesheetId}/comments")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class TimesheetCommentController {

    private static final Logger logger = LoggerFactory.getLogger(TimesheetCommentController.class);
    private final TimesheetCommentRepository commentRepository;
    private final TimesheetRepository timesheetRepository;
    private final NotificationService notificationService;

    public TimesheetCommentController(TimesheetCommentRepository commentRepository,
                                       TimesheetRepository timesheetRepository,
                                       NotificationService notificationService) {
        this.commentRepository = commentRepository;
        this.timesheetRepository = timesheetRepository;
        this.notificationService = notificationService;
    }

    @GetMapping
    public ResponseEntity<List<TimesheetCommentDTO>> getComments(@PathVariable Long timesheetId) {
        logger.debug("Fetching comments for timesheet {}", timesheetId);

        List<TimesheetComment> comments = commentRepository.findByTimesheetIdOrderByCreatedAtAsc(timesheetId);
        Map<Long, TimesheetCommentDTO> dtoMap = new LinkedHashMap<>();

        // Convert entities to DTOs first
        for (TimesheetComment comment : comments) {
            TimesheetCommentDTO dto = convertToDto(comment);
            dtoMap.put(comment.getId(), dto);
        }

        // Construct comment hierarchy
        List<TimesheetCommentDTO> rootComments = new ArrayList<>();
        for (TimesheetComment comment : comments) {
            TimesheetCommentDTO dto = dtoMap.get(comment.getId());
            TimesheetComment parent = comment.getParent();

            if (parent != null) {
                TimesheetCommentDTO parentDto = dtoMap.get(parent.getId());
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
    public ResponseEntity<TimesheetCommentDTO> addComment(@PathVariable Long timesheetId,
                                                            @RequestBody TimesheetCommentRequest request) {
        logger.debug("Adding comment to timesheet {} with parent {}", timesheetId, request.getParentId());

        Optional<Timesheet> timesheetOpt = timesheetRepository.findById(timesheetId);
        if (timesheetOpt.isEmpty()) {
            logger.warn("Attempted to add comment to non-existent timesheet {}", timesheetId);
            return ResponseEntity.notFound().build();
        }

        TimesheetComment comment = new TimesheetComment();
        comment.setTimesheet(timesheetOpt.get());
        comment.setContent(request.getContent());
        comment.setAuthorName(Optional.ofNullable(request.getAuthorName()).orElse("Unknown User"));
        comment.setAuthorRole(request.getAuthorRole());
        comment.setAuthorAvatar(request.getAuthorAvatar());

        if (request.getMentions() != null) {
            comment.setMentions(request.getMentions());
        }

        if (request.getParentId() != null) {
            Optional<TimesheetComment> parentOpt = commentRepository.findById(request.getParentId());
            if (parentOpt.isEmpty() || !parentOpt.get().getTimesheet().getId().equals(timesheetId)) {
                logger.warn("Invalid parent comment {} for timesheet {}", request.getParentId(), timesheetId);
                return ResponseEntity.badRequest().build();
            }
            comment.setParent(parentOpt.get());
        }

        TimesheetComment saved = commentRepository.save(comment);
        TimesheetCommentDTO dto = convertToDto(saved);

        // Create notifications for this comment
        try {
            notificationService.createTimesheetCommentNotifications(saved, request.getAuthorName());
        } catch (Exception e) {
            logger.error("Failed to create notifications for comment {}", saved.getId(), e);
            // Don't fail the comment creation if notifications fail
        }

        return ResponseEntity.ok(dto);
    }

    @DeleteMapping("/{commentId}")
    public ResponseEntity<Void> deleteComment(@PathVariable Long timesheetId,
                                              @PathVariable Long commentId) {
        logger.debug("Deleting comment {} from timesheet {}", commentId, timesheetId);

        Optional<TimesheetComment> commentOpt = commentRepository.findByIdAndTimesheetId(commentId, timesheetId);
        if (commentOpt.isEmpty()) {
            logger.warn("Attempted to delete non-existent comment {} for timesheet {}", commentId, timesheetId);
            return ResponseEntity.notFound().build();
        }

        commentRepository.delete(commentOpt.get());
        return ResponseEntity.noContent().build();
    }

    private TimesheetCommentDTO convertToDto(TimesheetComment comment) {
        TimesheetCommentDTO dto = new TimesheetCommentDTO();
        dto.setId(comment.getId());
        dto.setTimesheetId(comment.getTimesheet().getId());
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

    private void sortRepliesRecursively(TimesheetCommentDTO comment) {
        if (comment.getReplies() == null || comment.getReplies().isEmpty()) {
            return;
        }

        List<TimesheetCommentDTO> sortedReplies = comment.getReplies().stream()
            .sorted((a, b) -> a.getCreatedAt().compareTo(b.getCreatedAt()))
            .collect(Collectors.toList());

        comment.setReplies(sortedReplies);
        sortedReplies.forEach(this::sortRepliesRecursively);
    }
}
