package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TaskEntryRepository extends JpaRepository<TaskEntry, Long> {
    
    // Find tasks by status
    List<TaskEntry> findByStatus(String status);
    
    // Find tasks by project
    List<TaskEntry> findByProject(String project);
    
    // Find tasks by status and project
    List<TaskEntry> findByStatusAndProject(String status, String project);
    
    // Custom query to find tasks with filtering options
    @Query("SELECT t FROM TaskEntry t WHERE " +
           "(:status IS NULL OR :status = '' OR :status = 'All' OR t.status = :status) AND " +
           "(:project IS NULL OR :project = '' OR :project = 'All' OR t.project = :project)")
    List<TaskEntry> findTasksWithFilters(@Param("status") String status, @Param("project") String project);
} 