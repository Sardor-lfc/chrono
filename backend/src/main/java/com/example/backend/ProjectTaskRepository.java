package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

/**
 * Repository for managing ProjectTask entities.
 * Provides basic CRUD operations and custom queries.
 */
@Repository
public interface ProjectTaskRepository extends JpaRepository<ProjectTask, Long> {

    // Find all tasks for a specific project
    List<ProjectTask> findByProjectId(Long projectId);

    // Delete all tasks for a specific project
    void deleteByProjectId(Long projectId);
}
