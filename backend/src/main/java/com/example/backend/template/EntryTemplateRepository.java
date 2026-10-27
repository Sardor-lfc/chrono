package com.example.backend.template;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

public interface EntryTemplateRepository extends JpaRepository<EntryTemplate, Long> {

    List<EntryTemplate> findByUserEmailOrderByNameAsc(String userEmail);

    Optional<EntryTemplate> findByIdAndUserEmail(Long id, String userEmail);

    @Query("SELECT t FROM EntryTemplate t WHERE t.repeatDays IS NOT NULL AND t.repeatDays <> ''")
    List<EntryTemplate> findRepeating();
}
