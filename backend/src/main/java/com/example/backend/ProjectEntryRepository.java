package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProjectEntryRepository extends JpaRepository<ProjectEntry, Long> {
    
    // Find projects by status
    List<ProjectEntry> findByStatus(String status);
    
    // Find projects by client
    List<ProjectEntry> findByClient(String client);
    
    // Find projects by status and client
    List<ProjectEntry> findByStatusAndClient(String status, String client);
    
    // Custom query to find projects with filtering options
    @Query("SELECT p FROM ProjectEntry p WHERE " +
           "(:status IS NULL OR :status = '' OR :status = 'all' OR p.status = :status) AND " +
           "(:client IS NULL OR :client = '' OR :client = 'all' OR p.client = :client)")
    List<ProjectEntry> findProjectsWithFilters(@Param("status") String status, @Param("client") String client);
    
    // Get unique list of clients for dropdown filter
    @Query("SELECT DISTINCT p.client FROM ProjectEntry p WHERE p.client IS NOT NULL AND p.client != ''")
    List<String> findDistinctClients();
}
