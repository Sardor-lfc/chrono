package com.example.backend;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TimesheetCommentRepository extends JpaRepository<TimesheetComment, Long> {
    List<TimesheetComment> findByTimesheetIdOrderByCreatedAtAsc(Long timesheetId);
    Optional<TimesheetComment> findByIdAndTimesheetId(Long id, Long timesheetId);
}
