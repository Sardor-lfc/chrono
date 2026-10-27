package com.example.backend.calendar;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

public interface CalendarFeedRepository extends JpaRepository<CalendarFeed, Long> {

    List<CalendarFeed> findByUserEmailOrderByCreatedAtAsc(String userEmail);

    Optional<CalendarFeed> findByIdAndUserEmail(Long id, String userEmail);

    long countByUserEmail(String userEmail);
}
