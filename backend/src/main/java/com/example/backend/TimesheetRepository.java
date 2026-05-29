package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface TimesheetRepository extends JpaRepository<Timesheet, Long> {

    List<Timesheet> findByStatus(TimesheetStatus status);

    List<Timesheet> findByProjectId(Long projectId);

    List<Timesheet> findBySubmittedBy(String submittedBy);

    List<Timesheet> findBySubmittedByAndStatus(String submittedBy, TimesheetStatus status);

    List<Timesheet> findBySubmittedByAndProjectId(String submittedBy, Long projectId);

    List<Timesheet> findByWeek(String week);

    Optional<Timesheet> findByIdAndSubmittedBy(Long id, String submittedBy);

    boolean existsByIdAndSubmittedBy(Long id, String submittedBy);
}
