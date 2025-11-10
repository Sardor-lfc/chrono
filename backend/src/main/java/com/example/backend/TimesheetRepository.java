package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TimesheetRepository extends JpaRepository<Timesheet, Long> {

    // Find all timesheets by status
    List<Timesheet> findByStatus(String status);

    // Find all timesheets by project ID
    List<Timesheet> findByProjectId(Long projectId);

    // Find all timesheets submitted by a specific person
    List<Timesheet> findBySubmittedBy(String submittedBy);

    // Find all timesheets for a specific week
    List<Timesheet> findByWeek(String week);
}
