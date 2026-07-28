package com.example.backend.attachment;

import org.springframework.core.io.Resource;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attachments")
public class AttachmentController {

    private final AttachmentService attachmentService;

    public AttachmentController(AttachmentService attachmentService) {
        this.attachmentService = attachmentService;
    }

    // uploader comes from the token so it can't be forged
    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<AttachmentDTO> uploadFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "projectId", required = false) Long projectId,
            @RequestParam(value = "taskId", required = false) Long taskId,
            Authentication auth) {

        AttachmentDTO attachment = attachmentService.uploadFile(file, projectId, taskId, auth.getName());
        return ResponseEntity.ok(attachment);
    }

    @GetMapping("/{id}")
    public ResponseEntity<AttachmentDTO> getAttachment(@PathVariable Long id, Authentication auth) {
        return ResponseEntity.ok(attachmentService.getAttachment(id, auth.getName()));
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<Resource> downloadFile(@PathVariable Long id, Authentication auth) {
        AttachmentDTO attachment = attachmentService.getAttachment(id, auth.getName());
        Resource resource = attachmentService.downloadFile(id, auth.getName());

        String contentType = attachment.getFileType();
        if (contentType == null) {
            contentType = "application/octet-stream";
        }

        // let Spring encode the filename, a quote in it would break a hand built header
        ContentDisposition disposition = ContentDisposition.attachment()
            .filename(attachment.getOriginalFilename(), StandardCharsets.UTF_8)
            .build();

        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType(contentType))
            .header(HttpHeaders.CONTENT_DISPOSITION, disposition.toString())
            .header("X-Content-Type-Options", "nosniff")
            .body(resource);
    }

    @GetMapping("/{id}/download-url")
    public ResponseEntity<Map<String, String>> getDownloadUrl(@PathVariable Long id, Authentication auth) {
        return ResponseEntity.ok(Map.of("url", attachmentService.getDownloadUrl(id, auth.getName())));
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<AttachmentDTO>> getProjectAttachments(
            @PathVariable Long projectId,
            @RequestParam(value = "includeTaskAttachments", defaultValue = "true") boolean includeTaskAttachments,
            Authentication auth) {

        List<AttachmentDTO> attachments;
        if (includeTaskAttachments) {
            attachments = attachmentService.getProjectAttachments(projectId, auth.getName());
        } else {
            attachments = attachmentService.getProjectOnlyAttachments(projectId, auth.getName());
        }
        return ResponseEntity.ok(attachments);
    }

    @GetMapping("/task/{taskId}")
    public ResponseEntity<List<AttachmentDTO>> getTaskAttachments(@PathVariable Long taskId, Authentication auth) {
        return ResponseEntity.ok(attachmentService.getTaskAttachments(taskId, auth.getName()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAttachment(@PathVariable Long id, Authentication auth) {
        attachmentService.deleteAttachment(id, auth.getName());
        return ResponseEntity.noContent().build();
    }
}
