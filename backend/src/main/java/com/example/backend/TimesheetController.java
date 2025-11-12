package com.example.backend;

import com.example.backend.gamification.service.GamificationService;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/timesheets")
@CrossOrigin(origins = "*")
public class TimesheetController {

    @Autowired
    private TimesheetRepository timesheetRepository;

    @Autowired
    private TimesheetEntryRepository timesheetEntryRepository;

    @Autowired
    private GamificationService gamificationService;

    // Get all timesheets
    @GetMapping
    public ResponseEntity<List<TimesheetDTO>> getAllTimesheets() {
        List<Timesheet> timesheets = timesheetRepository.findAll();
        List<TimesheetDTO> dtos = timesheets.stream()
            .map(TimesheetDTO::fromEntity)
            .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    // Get timesheet by ID
    @GetMapping("/{id}")
    public ResponseEntity<TimesheetDTO> getTimesheetById(@PathVariable Long id) {
        return timesheetRepository.findById(id)
            .map(timesheet -> ResponseEntity.ok(TimesheetDTO.fromEntity(timesheet)))
            .orElse(ResponseEntity.notFound().build());
    }

    // Get timesheets by status
    @GetMapping("/status/{status}")
    public ResponseEntity<List<TimesheetDTO>> getTimesheetsByStatus(@PathVariable String status) {
        List<Timesheet> timesheets = timesheetRepository.findByStatus(status);
        List<TimesheetDTO> dtos = timesheets.stream()
            .map(TimesheetDTO::fromEntity)
            .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    // Get timesheets by project ID
    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<TimesheetDTO>> getTimesheetsByProject(@PathVariable Long projectId) {
        List<Timesheet> timesheets = timesheetRepository.findByProjectId(projectId);
        List<TimesheetDTO> dtos = timesheets.stream()
            .map(TimesheetDTO::fromEntity)
            .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    // Create new timesheet
    @PostMapping
    public ResponseEntity<TimesheetDTO> createTimesheet(@RequestBody TimesheetRequest request) {
        Timesheet timesheet = new Timesheet(
            request.getWeek(),
            request.getProjectId(),
            request.getProjectName(),
            request.getTotalHours(),
            request.getHourlyRate(),
            request.getSubmittedBy()
        );

        // Add breakdown entries
        if (request.getBreakdown() != null) {
            for (TimesheetEntryDTO entryDTO : request.getBreakdown()) {
                TimesheetEntry entry = new TimesheetEntry(
                    entryDTO.getDate(),
                    entryDTO.getHours(),
                    entryDTO.getTask()
                );
                timesheet.addEntry(entry);
            }
        }

        Timesheet savedTimesheet = timesheetRepository.save(timesheet);
        gamificationService.handleTimesheetUpdated(savedTimesheet.getSubmittedBy());
        return ResponseEntity.status(HttpStatus.CREATED).body(TimesheetDTO.fromEntity(savedTimesheet));
    }

    // Update timesheet
    @PutMapping("/{id}")
    public ResponseEntity<TimesheetDTO> updateTimesheet(@PathVariable Long id, @RequestBody TimesheetRequest request) {
        return timesheetRepository.findById(id)
            .map(timesheet -> {
                timesheet.setWeek(request.getWeek());
                timesheet.setProjectId(request.getProjectId());
                timesheet.setProjectName(request.getProjectName());
                timesheet.setTotalHours(request.getTotalHours());
                timesheet.setHourlyRate(request.getHourlyRate());
                timesheet.setSubmittedBy(request.getSubmittedBy());

                // Clear and re-add entries
                timesheet.getEntries().clear();
                if (request.getBreakdown() != null) {
                    for (TimesheetEntryDTO entryDTO : request.getBreakdown()) {
                        TimesheetEntry entry = new TimesheetEntry(
                            entryDTO.getDate(),
                            entryDTO.getHours(),
                            entryDTO.getTask()
                        );
                        timesheet.addEntry(entry);
                    }
                }

                Timesheet updatedTimesheet = timesheetRepository.save(timesheet);
                gamificationService.handleTimesheetUpdated(updatedTimesheet.getSubmittedBy());
                return ResponseEntity.ok(TimesheetDTO.fromEntity(updatedTimesheet));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    // Update timesheet status (approve/reject)
    @PutMapping("/{id}/status")
    public ResponseEntity<TimesheetDTO> updateTimesheetStatus(
            @PathVariable Long id,
            @RequestBody StatusUpdateRequest request) {
        return timesheetRepository.findById(id)
            .map(timesheet -> {
                timesheet.setStatus(request.getStatus());
                Timesheet updatedTimesheet = timesheetRepository.save(timesheet);
                gamificationService.handleTimesheetUpdated(updatedTimesheet.getSubmittedBy());
                return ResponseEntity.ok(TimesheetDTO.fromEntity(updatedTimesheet));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    // Delete timesheet
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTimesheet(@PathVariable Long id) {
        if (timesheetRepository.existsById(id)) {
            timesheetRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    // Inner class for status update requests
    public static class StatusUpdateRequest {
        private String status;

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }
    }
}
