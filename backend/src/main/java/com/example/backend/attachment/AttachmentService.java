package com.example.backend.attachment;

import com.example.backend.exception.BadRequestException;
import com.example.backend.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
public class AttachmentService {

    private final AttachmentRepository attachmentRepository;
    private final S3StorageService storage;
    private final String keyPrefix;

    private static final long MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
    private static final Set<String> ALLOWED_TYPES = Set.of(
        "image/jpeg", "image/png", "image/gif", "image/webp",
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "application/vnd.ms-excel",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "text/plain", "text/csv",
        "application/zip", "application/x-rar-compressed"
    );

    public AttachmentService(
            AttachmentRepository attachmentRepository,
            S3StorageService storage,
            @Value("${aws.s3.prefix:attachments}") String keyPrefix) {
        this.attachmentRepository = attachmentRepository;
        this.storage = storage;
        this.keyPrefix = keyPrefix;
    }

    public AttachmentDTO uploadFile(MultipartFile file, Long projectId, Long taskId, String uploadedBy) {
        validateFile(file);

        String originalFilename = file.getOriginalFilename();
        String storedFilename = UUID.randomUUID() + getFileExtension(originalFilename);
        String key = keyPrefix + "/" + storedFilename;

        try {
            storage.upload(key, file.getInputStream(), file.getSize(), file.getContentType());
        } catch (IOException e) {
            throw new RuntimeException("Failed to read uploaded file", e);
        }

        Attachment attachment = new Attachment();
        attachment.setFilename(storedFilename);
        attachment.setOriginalFilename(originalFilename);
        attachment.setFileType(file.getContentType());
        attachment.setFileSize(file.getSize());
        attachment.setFilePath(key);
        attachment.setProjectId(projectId);
        attachment.setTaskId(taskId);
        attachment.setUploadedBy(uploadedBy);

        Attachment saved = attachmentRepository.save(attachment);
        return AttachmentDTO.fromEntity(saved);
    }

    public Resource downloadFile(Long id) {
        Attachment attachment = attachmentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Attachment not found: " + id));

        byte[] data = storage.download(attachment.getFilePath());
        return new ByteArrayResource(data);
    }

    public String getDownloadUrl(Long id) {
        Attachment attachment = attachmentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Attachment not found: " + id));
        return storage.presignedDownloadUrl(attachment.getFilePath(), attachment.getOriginalFilename());
    }

    public AttachmentDTO getAttachment(Long id) {
        Attachment attachment = attachmentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Attachment not found: " + id));
        return AttachmentDTO.fromEntity(attachment);
    }

    public List<AttachmentDTO> getProjectAttachments(Long projectId) {
        return attachmentRepository.findByProjectIdOrderByUploadedAtDesc(projectId)
            .stream()
            .map(AttachmentDTO::fromEntity)
            .toList();
    }

    public List<AttachmentDTO> getProjectOnlyAttachments(Long projectId) {
        return attachmentRepository.findByProjectIdAndTaskIdIsNullOrderByUploadedAtDesc(projectId)
            .stream()
            .map(AttachmentDTO::fromEntity)
            .toList();
    }

    public List<AttachmentDTO> getTaskAttachments(Long taskId) {
        return attachmentRepository.findByTaskIdOrderByUploadedAtDesc(taskId)
            .stream()
            .map(AttachmentDTO::fromEntity)
            .toList();
    }

    public void deleteAttachment(Long id) {
        Attachment attachment = attachmentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Attachment not found: " + id));

        try {
            storage.delete(attachment.getFilePath());
        } catch (Exception e) {
            // don't fail if S3 delete fails, still drop the DB row
        }

        attachmentRepository.delete(attachment);
    }

    private void validateFile(MultipartFile file) {
        if (file.isEmpty()) {
            throw new BadRequestException("File is empty");
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new BadRequestException("File size exceeds maximum allowed (10MB)");
        }

        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_TYPES.contains(contentType)) {
            throw new BadRequestException("File type not allowed: " + contentType);
        }
    }

    private String getFileExtension(String filename) {
        if (filename == null || !filename.contains(".")) {
            return "";
        }
        return filename.substring(filename.lastIndexOf("."));
    }
}
