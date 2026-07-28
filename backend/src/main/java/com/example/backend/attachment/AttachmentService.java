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

    private static final Set<String> ALLOWED_EXTENSIONS = Set.of(
        ".jpg", ".jpeg", ".png", ".gif", ".webp",
        ".pdf", ".doc", ".docx", ".xls", ".xlsx",
        ".txt", ".csv", ".zip", ".rar"
    );

    public AttachmentService(
            AttachmentRepository attachmentRepository,
            S3StorageService storage,
            @Value("${aws.s3.prefix:attachments}") String keyPrefix) {
        this.attachmentRepository = attachmentRepository;
        this.storage = storage;
        this.keyPrefix = keyPrefix;
    }

    public AttachmentDTO uploadFile(MultipartFile file, Long projectId, Long taskId, String ownerEmail) {
        String contentType = validateFile(file);

        String originalFilename = sanitizeFilename(file.getOriginalFilename());
        String storedFilename = UUID.randomUUID() + getFileExtension(originalFilename);
        String key = keyPrefix + "/" + storedFilename;

        try {
            storage.upload(key, file.getInputStream(), file.getSize(), contentType);
        } catch (IOException e) {
            throw new RuntimeException("Failed to read uploaded file", e);
        }

        Attachment attachment = new Attachment();
        attachment.setFilename(storedFilename);
        attachment.setOriginalFilename(originalFilename);
        attachment.setFileType(contentType);
        attachment.setFileSize(file.getSize());
        attachment.setFilePath(key);
        attachment.setProjectId(projectId);
        attachment.setTaskId(taskId);
        attachment.setUploadedBy(ownerEmail);
        attachment.setOwnerEmail(ownerEmail);

        Attachment saved = attachmentRepository.save(attachment);
        return AttachmentDTO.fromEntity(saved);
    }

    private Attachment owned(Long id, String ownerEmail) {
        return attachmentRepository.findByIdAndOwnerEmail(id, ownerEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Attachment not found: " + id));
    }

    public Resource downloadFile(Long id, String ownerEmail) {
        Attachment attachment = owned(id, ownerEmail);
        byte[] data = storage.download(attachment.getFilePath());
        return new ByteArrayResource(data);
    }

    public String getDownloadUrl(Long id, String ownerEmail) {
        Attachment attachment = owned(id, ownerEmail);
        return storage.presignedDownloadUrl(attachment.getFilePath(), attachment.getOriginalFilename());
    }

    public AttachmentDTO getAttachment(Long id, String ownerEmail) {
        return AttachmentDTO.fromEntity(owned(id, ownerEmail));
    }

    public List<AttachmentDTO> getProjectAttachments(Long projectId, String ownerEmail) {
        return attachmentRepository.findByProjectIdAndOwnerEmailOrderByUploadedAtDesc(projectId, ownerEmail)
            .stream()
            .map(AttachmentDTO::fromEntity)
            .toList();
    }

    public List<AttachmentDTO> getProjectOnlyAttachments(Long projectId, String ownerEmail) {
        return attachmentRepository
            .findByProjectIdAndOwnerEmailAndTaskIdIsNullOrderByUploadedAtDesc(projectId, ownerEmail)
            .stream()
            .map(AttachmentDTO::fromEntity)
            .toList();
    }

    public List<AttachmentDTO> getTaskAttachments(Long taskId, String ownerEmail) {
        return attachmentRepository.findByTaskIdAndOwnerEmailOrderByUploadedAtDesc(taskId, ownerEmail)
            .stream()
            .map(AttachmentDTO::fromEntity)
            .toList();
    }

    public void deleteAttachment(Long id, String ownerEmail) {
        Attachment attachment = owned(id, ownerEmail);

        try {
            storage.delete(attachment.getFilePath());
        } catch (Exception e) {
            // don't fail if S3 delete fails, still drop the DB row
        }

        attachmentRepository.delete(attachment);
    }

    // returns the content type we're happy to store, not the one the client claimed
    private String validateFile(MultipartFile file) {
        if (file.isEmpty()) {
            throw new BadRequestException("File is empty");
        }

        if (file.getSize() > MAX_FILE_SIZE) {
            throw new BadRequestException("File size exceeds maximum allowed (10MB)");
        }

        // client sets this header so don't trust it, strip params and check the allow list
        String contentType = file.getContentType();
        if (contentType != null) {
            contentType = contentType.split(";")[0].trim().toLowerCase();
        }
        if (contentType == null || !ALLOWED_TYPES.contains(contentType)) {
            throw new BadRequestException("File type not allowed");
        }

        // content type is easy to fake, check the extension too
        String extension = getFileExtension(sanitizeFilename(file.getOriginalFilename())).toLowerCase();
        if (!extension.isEmpty() && !ALLOWED_EXTENSIONS.contains(extension)) {
            throw new BadRequestException("File extension not allowed: " + extension);
        }

        return contentType;
    }

    // drop any path and characters that could mess up the s3 key or the download header
    private String sanitizeFilename(String filename) {
        if (filename == null || filename.isBlank()) {
            return "file";
        }
        String name = filename.replace('\\', '/');
        name = name.substring(name.lastIndexOf('/') + 1);
        name = name.replaceAll("[\\p{Cntrl}\"]", "").replace("..", "").trim();
        if (name.isBlank()) {
            return "file";
        }
        if (name.length() > 200) {
            name = name.substring(0, 200);
        }
        return name;
    }

    private String getFileExtension(String filename) {
        if (filename == null || !filename.contains(".")) {
            return "";
        }
        return filename.substring(filename.lastIndexOf("."));
    }
}
