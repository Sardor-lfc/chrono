package com.example.backend.attachment;

import com.example.backend.exception.BadRequestException;
import com.example.backend.exception.ResourceNotFoundException;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.MalformedURLException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Set;
import java.util.UUID;

@Service
public class AttachmentService {

    private final AttachmentRepository attachmentRepository;
    private final Path uploadPath;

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
            @Value("${app.upload.dir:./data/attachments}") String uploadDir) {
        this.attachmentRepository = attachmentRepository;
        this.uploadPath = Paths.get(uploadDir).toAbsolutePath().normalize();
        createUploadDirectory();
    }

    private void createUploadDirectory() {
        try {
            Files.createDirectories(this.uploadPath);
        } catch (IOException e) {
            throw new RuntimeException("Could not create upload directory", e);
        }
    }

    public AttachmentDTO uploadFile(MultipartFile file, Long projectId, Long taskId, String uploadedBy) {
        validateFile(file);

        String originalFilename = file.getOriginalFilename();
        String fileExtension = getFileExtension(originalFilename);
        String storedFilename = UUID.randomUUID().toString() + fileExtension;

        try {
            Path targetLocation = this.uploadPath.resolve(storedFilename);
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);

            Attachment attachment = new Attachment();
            attachment.setFilename(storedFilename);
            attachment.setOriginalFilename(originalFilename);
            attachment.setFileType(file.getContentType());
            attachment.setFileSize(file.getSize());
            attachment.setFilePath(targetLocation.toString());
            attachment.setProjectId(projectId);
            attachment.setTaskId(taskId);
            attachment.setUploadedBy(uploadedBy);

            Attachment saved = attachmentRepository.save(attachment);
            return AttachmentDTO.fromEntity(saved);
        } catch (IOException e) {
            throw new RuntimeException("Failed to store file", e);
        }
    }

    public Resource downloadFile(Long id) {
        Attachment attachment = attachmentRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Attachment not found: " + id));

        try {
            Path filePath = Paths.get(attachment.getFilePath());
            Resource resource = new UrlResource(filePath.toUri());

            if (resource.exists() && resource.isReadable()) {
                return resource;
            } else {
                throw new ResourceNotFoundException("File not found on disk: " + id);
            }
        } catch (MalformedURLException e) {
            throw new RuntimeException("Error reading file", e);
        }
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
            Path filePath = Paths.get(attachment.getFilePath());
            Files.deleteIfExists(filePath);
        } catch (IOException e) {
            // log but don't fail - DB record will still be deleted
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
