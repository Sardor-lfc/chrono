package com.example.backend.attachment;

import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/attachments")
public class AttachmentController {

    private final AttachmentService attachmentService;

    public AttachmentController(AttachmentService attachmentService) {
        this.attachmentService = attachmentService;
    }

    @PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<AttachmentDTO> uploadFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "projectId", required = false) Long projectId,
            @RequestParam(value = "taskId", required = false) Long taskId,
            @RequestParam(value = "uploadedBy", required = false, defaultValue = "User") String uploadedBy) {

        AttachmentDTO attachment = attachmentService.uploadFile(file, projectId, taskId, uploadedBy);
        return ResponseEntity.ok(attachment);
    }

    @GetMapping("/{id}")
    public ResponseEntity<AttachmentDTO> getAttachment(@PathVariable Long id) {
        return ResponseEntity.ok(attachmentService.getAttachment(id));
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<Resource> downloadFile(@PathVariable Long id) {
        AttachmentDTO attachment = attachmentService.getAttachment(id);
        Resource resource = attachmentService.downloadFile(id);

        String contentType = attachment.getFileType();
        if (contentType == null) {
            contentType = "application/octet-stream";
        }

        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType(contentType))
            .header(HttpHeaders.CONTENT_DISPOSITION,
                "attachment; filename=\"" + attachment.getOriginalFilename() + "\"")
            .body(resource);
    }

    @GetMapping("/{id}/download-url")
    public ResponseEntity<Map<String, String>> getDownloadUrl(@PathVariable Long id) {
        return ResponseEntity.ok(Map.of("url", attachmentService.getDownloadUrl(id)));
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<AttachmentDTO>> getProjectAttachments(
            @PathVariable Long projectId,
            @RequestParam(value = "includeTaskAttachments", defaultValue = "true") boolean includeTaskAttachments) {

        List<AttachmentDTO> attachments;
        if (includeTaskAttachments) {
            attachments = attachmentService.getProjectAttachments(projectId);
        } else {
            attachments = attachmentService.getProjectOnlyAttachments(projectId);
        }
        return ResponseEntity.ok(attachments);
    }

    @GetMapping("/task/{taskId}")
    public ResponseEntity<List<AttachmentDTO>> getTaskAttachments(@PathVariable Long taskId) {
        return ResponseEntity.ok(attachmentService.getTaskAttachments(taskId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAttachment(@PathVariable Long id) {
        attachmentService.deleteAttachment(id);
        return ResponseEntity.noContent().build();
    }
}
