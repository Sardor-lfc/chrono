package com.example.backend;

import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface ActivityEntryRepository extends JpaRepository<ActivityEntry, Long> {

    List<ActivityEntry> findByUserEmailAndCategory(String userEmail, String category);

    List<ActivityEntry> findByUserEmailOrderByCreatedAtDesc(String userEmail);

    List<ActivityEntry> findByUserEmailAndEntryDateBetweenOrderByEntryDateAsc(
            String userEmail, LocalDate from, LocalDate to);

    List<ActivityEntry> findByInvoiceId(Long invoiceId);

    @Query("SELECT a FROM ActivityEntry a WHERE a.userEmail = :userEmail AND a.billable = true " +
           "AND a.invoiceId IS NULL AND a.entryDate BETWEEN :from AND :to " +
           "AND (:client IS NULL OR LOWER(a.clientName) = LOWER(:client)) " +
           "ORDER BY a.entryDate ASC, a.startTime ASC")
    List<ActivityEntry> findUnbilled(@Param("userEmail") String userEmail,
                                     @Param("client") String client,
                                     @Param("from") LocalDate from,
                                     @Param("to") LocalDate to);

    @Query("SELECT a FROM ActivityEntry a WHERE a.userEmail = :userEmail " +
           "AND LOWER(a.projectName) = LOWER(:project)")
    List<ActivityEntry> findByProjectName(@Param("userEmail") String userEmail,
                                          @Param("project") String project);

    @Query("SELECT a FROM ActivityEntry a WHERE a.startInstant IS NULL AND a.entryDate IS NOT NULL")
    List<ActivityEntry> findMissingInstants(Pageable pageable);

    @Query("SELECT DISTINCT a.category FROM ActivityEntry a WHERE a.userEmail = :userEmail AND a.category IS NOT NULL AND a.category != ''")
    List<String> findDistinctCategoriesByUserEmail(@Param("userEmail") String userEmail);

    Optional<ActivityEntry> findByIdAndUserEmail(Long id, String userEmail);

    boolean existsByIdAndUserEmail(Long id, String userEmail);
}
