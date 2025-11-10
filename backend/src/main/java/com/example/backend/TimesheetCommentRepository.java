package com.example.backend;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TimesheetCommentRepository extends JpaRepository<TimesheetComment, Long> {
    List<TimesheetComment> findByTimesheetIdOrderByCreatedAtAsc(Long timesheetId);
}
