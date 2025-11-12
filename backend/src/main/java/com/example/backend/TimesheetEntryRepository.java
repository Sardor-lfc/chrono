package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface TimesheetEntryRepository extends JpaRepository<TimesheetEntry, Long> {

    // Find all entries for a specific timesheet
    List<TimesheetEntry> findByTimesheetId(Long timesheetId);

    // Find all entries for a specific date
    List<TimesheetEntry> findByDate(LocalDate date);

    // Find all entries linked to timesheets submitted by a user
    List<TimesheetEntry> findByTimesheetSubmittedBy(String submittedBy);
}
