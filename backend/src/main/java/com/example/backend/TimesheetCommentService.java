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
public class TimesheetCommentService {

    private static final Logger logger = LoggerFactory.getLogger(TimesheetCommentService.class);

    private final TimesheetCommentRepository comments;
    private final TimesheetRepository timesheets;
    private final NotificationService notifications;

    public TimesheetCommentService(TimesheetCommentRepository comments,
                                   TimesheetRepository timesheets,
                                   NotificationService notifications) {
        this.comments = comments;
        this.timesheets = timesheets;
        this.notifications = notifications;
    }

    // mentions are lazy and open-in-view is off, so map inside a transaction
    @Transactional(readOnly = true)
    public List<TimesheetCommentDTO> thread(Long timesheetId) {
        return CommentThreads.build(comments.findByTimesheetIdOrderByCreatedAtAsc(timesheetId).stream()
            .map(TimesheetCommentDTO::fromEntity)
            .collect(Collectors.toList()));
    }

    public TimesheetCommentDTO add(Long timesheetId, TimesheetCommentRequest request) {
        Timesheet timesheet = timesheets.findById(timesheetId)
            .orElseThrow(() -> new ResourceNotFoundException("Timesheet", "id", timesheetId));

        TimesheetComment comment = new TimesheetComment();
        comment.setTimesheet(timesheet);
        comment.setContent(request.getContent());
        comment.setAuthorName(Optional.ofNullable(request.getAuthorName()).orElse("Unknown User"));
        comment.setAuthorRole(request.getAuthorRole());
        comment.setAuthorAvatar(request.getAuthorAvatar());
        if (request.getMentions() != null) {
            comment.setMentions(request.getMentions());
        }

        if (request.getParentId() != null) {
            TimesheetComment parent = comments.findById(request.getParentId())
                .filter(p -> p.getTimesheet().getId().equals(timesheetId))
                .orElseThrow(() -> new BadRequestException("parentId", "Invalid parent comment for this timesheet"));
            comment.setParent(parent);
        }

        TimesheetComment saved = comments.save(comment);
        try {
            notifications.createCommentNotifications(saved, request.getAuthorName());
        } catch (Exception err) {
            logger.error("Failed to create notifications for comment {}", saved.getId(), err);
        }
        return TimesheetCommentDTO.fromEntity(saved);
    }

    public boolean delete(Long timesheetId, Long commentId) {
        Optional<TimesheetComment> comment = comments.findByIdAndTimesheetId(commentId, timesheetId);
        comment.ifPresent(comments::delete);
        return comment.isPresent();
    }
}
