package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDate;
import java.util.List;

@Repository
public interface TimesheetEntryRepository extends JpaRepository<TimesheetEntry, Long> {

    List<TimesheetEntry> findByTimesheetId(Long timesheetId);

    List<TimesheetEntry> findByDate(LocalDate date);

    List<TimesheetEntry> findByTimesheetSubmittedBy(String submittedBy);
}
