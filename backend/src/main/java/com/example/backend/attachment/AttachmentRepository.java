package com.example.backend.attachment;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AttachmentRepository extends JpaRepository<Attachment, Long> {

    List<Attachment> findByProjectIdOrderByUploadedAtDesc(Long projectId);

    List<Attachment> findByTaskIdOrderByUploadedAtDesc(Long taskId);

    List<Attachment> findByProjectIdAndTaskIdIsNullOrderByUploadedAtDesc(Long projectId);

    long countByProjectId(Long projectId);

    long countByTaskId(Long taskId);
}
