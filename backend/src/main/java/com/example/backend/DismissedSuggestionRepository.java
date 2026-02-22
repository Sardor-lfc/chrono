package com.example.backend;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface DismissedSuggestionRepository extends JpaRepository<DismissedSuggestion, Long> {
    List<DismissedSuggestion> findByUserEmailAndDismissedDate(String userEmail, LocalDate dismissedDate);
    boolean existsByUserEmailAndPatternKeyAndDismissedDate(String userEmail, String patternKey, LocalDate dismissedDate);
}
