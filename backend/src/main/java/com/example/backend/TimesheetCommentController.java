package com.example.backend;

import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/timesheets/{timesheetId}/comments")
public class TimesheetCommentController {

    private final TimesheetCommentService comments;

    public TimesheetCommentController(TimesheetCommentService comments) {
        this.comments = comments;
    }

    @GetMapping
    public ResponseEntity<List<TimesheetCommentDTO>> getComments(@PathVariable Long timesheetId) {
        return ResponseEntity.ok(comments.thread(timesheetId));
    }

    @PostMapping
    public ResponseEntity<TimesheetCommentDTO> addComment(@PathVariable Long timesheetId,
                                                          @RequestBody TimesheetCommentRequest request) {
        return ResponseEntity.ok(comments.add(timesheetId, request));
    }

    @DeleteMapping("/{commentId}")
    public ResponseEntity<Void> deleteComment(@PathVariable Long timesheetId, @PathVariable Long commentId) {
        return comments.delete(timesheetId, commentId)
            ? ResponseEntity.noContent().build()
            : ResponseEntity.notFound().build();
    }
}
