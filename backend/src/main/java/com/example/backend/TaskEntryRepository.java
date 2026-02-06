package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TaskEntryRepository extends JpaRepository<TaskEntry, Long> {

    List<TaskEntry> findByUserEmail(String userEmail);

    List<TaskEntry> findByUserEmailOrderByCreatedAtDesc(String userEmail);

    List<TaskEntry> findByUserEmailAndStatus(String userEmail, String status);

    List<TaskEntry> findByUserEmailAndProject(String userEmail, String project);

    List<TaskEntry> findByUserEmailAndStatusAndProject(String userEmail, String status, String project);

    Optional<TaskEntry> findByIdAndUserEmail(Long id, String userEmail);

    boolean existsByIdAndUserEmail(Long id, String userEmail);

    @Query("SELECT t FROM TaskEntry t WHERE t.userEmail = :userEmail AND " +
           "(:status IS NULL OR :status = '' OR :status = 'All' OR t.status = :status) AND " +
           "(:project IS NULL OR :project = '' OR :project = 'All' OR t.project = :project)")
    List<TaskEntry> findTasksWithFilters(
            @Param("userEmail") String userEmail,
            @Param("status") String status,
            @Param("project") String project);
}
