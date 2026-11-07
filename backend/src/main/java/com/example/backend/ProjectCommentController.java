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
@RequestMapping("/api/projects/{projectId}/comments")
public class ProjectCommentController {

    private final ProjectCommentService comments;

    public ProjectCommentController(ProjectCommentService comments) {
        this.comments = comments;
    }

    @GetMapping
    public ResponseEntity<List<ProjectCommentDTO>> getComments(@PathVariable Long projectId) {
        return ResponseEntity.ok(comments.thread(projectId));
    }

    @PostMapping
    public ResponseEntity<ProjectCommentDTO> addComment(@PathVariable Long projectId,
                                                        @RequestBody ProjectCommentRequest request) {
        return ResponseEntity.ok(comments.add(projectId, request));
    }

    @DeleteMapping("/{commentId}")
    public ResponseEntity<Void> deleteComment(@PathVariable Long projectId, @PathVariable Long commentId) {
        return comments.delete(projectId, commentId)
            ? ResponseEntity.noContent().build()
            : ResponseEntity.notFound().build();
    }
}
