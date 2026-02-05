package com.example.backend;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProjectEntryRepository extends JpaRepository<ProjectEntry, Long> {

    @Query("SELECT p FROM ProjectEntry p WHERE p.userEmail = :userEmail AND " +
           "(:status IS NULL OR :status = '' OR :status = 'all' OR p.status = :status) AND " +
           "(:client IS NULL OR :client = '' OR :client = 'all' OR p.client = :client)")
    List<ProjectEntry> findByUserEmailWithFilters(
            @Param("userEmail") String userEmail,
            @Param("status") String status,
            @Param("client") String client);

    Page<ProjectEntry> findByUserEmail(String userEmail, Pageable pageable);

    @Query("SELECT DISTINCT p.client FROM ProjectEntry p WHERE p.userEmail = :userEmail AND p.client IS NOT NULL AND p.client != ''")
    List<String> findDistinctClientsByUserEmail(@Param("userEmail") String userEmail);

    Optional<ProjectEntry> findByIdAndUserEmail(Long id, String userEmail);

    boolean existsByIdAndUserEmail(Long id, String userEmail);
}
