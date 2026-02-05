package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ActivityEntryRepository extends JpaRepository<ActivityEntry, Long> {

    List<ActivityEntry> findByUserEmailAndCategory(String userEmail, String category);

    List<ActivityEntry> findByUserEmailOrderByCreatedAtDesc(String userEmail);

    @Query("SELECT DISTINCT a.category FROM ActivityEntry a WHERE a.userEmail = :userEmail AND a.category IS NOT NULL AND a.category != ''")
    List<String> findDistinctCategoriesByUserEmail(@Param("userEmail") String userEmail);

    Optional<ActivityEntry> findByIdAndUserEmail(Long id, String userEmail);

    boolean existsByIdAndUserEmail(Long id, String userEmail);
}
