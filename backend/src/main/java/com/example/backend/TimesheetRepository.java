package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface TimesheetRepository extends JpaRepository<Timesheet, Long> {

    List<Timesheet> findByStatus(String status);

    List<Timesheet> findByProjectId(Long projectId);

    List<Timesheet> findBySubmittedBy(String submittedBy);

    List<Timesheet> findBySubmittedByAndStatus(String submittedBy, String status);

    List<Timesheet> findBySubmittedByAndProjectId(String submittedBy, Long projectId);

    List<Timesheet> findByWeek(String week);
}
