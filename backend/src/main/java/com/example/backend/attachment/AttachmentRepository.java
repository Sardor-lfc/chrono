package com.example.backend.attachment;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface AttachmentRepository extends JpaRepository<Attachment, Long> {

    Optional<Attachment> findByIdAndOwnerEmail(Long id, String ownerEmail);

    List<Attachment> findByProjectIdAndOwnerEmailOrderByUploadedAtDesc(Long projectId, String ownerEmail);

    List<Attachment> findByTaskIdAndOwnerEmailOrderByUploadedAtDesc(Long taskId, String ownerEmail);

    List<Attachment> findByProjectIdAndOwnerEmailAndTaskIdIsNullOrderByUploadedAtDesc(Long projectId, String ownerEmail);

    long countByProjectId(Long projectId);

    long countByTaskId(Long taskId);
}
