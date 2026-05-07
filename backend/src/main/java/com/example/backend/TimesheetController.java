package com.example.backend;

import com.example.backend.gamification.service.GamificationService;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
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
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class TimesheetController {

    private static final Logger logger = LoggerFactory.getLogger(TimesheetController.class);
    private static final Set<String> VALID_STATUSES = Set.of("pending", "approved", "rejected");

    private final TimesheetRepository timesheetRepository;
    private final TimesheetEntryRepository timesheetEntryRepository;
    private final GamificationService gamificationService;

    public TimesheetController(TimesheetRepository timesheetRepository,
                               TimesheetEntryRepository timesheetEntryRepository,
                               GamificationService gamificationService) {
        this.timesheetRepository = timesheetRepository;
        this.timesheetEntryRepository = timesheetEntryRepository;
        this.gamificationService = gamificationService;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping
    public ResponseEntity<List<TimesheetDTO>> getAllTimesheets() {
        String userEmail = getCurrentUserEmail();
        List<Timesheet> timesheets = timesheetRepository.findBySubmittedBy(userEmail);
        List<TimesheetDTO> dtos = timesheets.stream()
            .map(TimesheetDTO::fromEntity)
            .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TimesheetDTO> getTimesheetById(@PathVariable Long id) {
        String userEmail = getCurrentUserEmail();
        return timesheetRepository.findByIdAndSubmittedBy(id, userEmail)
            .map(timesheet -> ResponseEntity.ok(TimesheetDTO.fromEntity(timesheet)))
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<TimesheetDTO>> getTimesheetsByStatus(@PathVariable String status) {
        String userEmail = getCurrentUserEmail();
        List<Timesheet> timesheets = timesheetRepository.findBySubmittedByAndStatus(userEmail, status);
        List<TimesheetDTO> dtos = timesheets.stream()
            .map(TimesheetDTO::fromEntity)
            .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<TimesheetDTO>> getTimesheetsByProject(@PathVariable Long projectId) {
        String userEmail = getCurrentUserEmail();
        List<Timesheet> timesheets = timesheetRepository.findBySubmittedByAndProjectId(userEmail, projectId);
        List<TimesheetDTO> dtos = timesheets.stream()
            .map(TimesheetDTO::fromEntity)
            .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @PostMapping
    public ResponseEntity<TimesheetDTO> createTimesheet(@RequestBody TimesheetRequest request) {
        String userEmail = getCurrentUserEmail();

        Timesheet timesheet = new Timesheet(
            request.getWeek(),
            request.getProjectId(),
            request.getProjectName(),
            request.getTotalHours(),
            request.getHourlyRate(),
            userEmail
        );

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

        Timesheet saved = timesheetRepository.save(timesheet);
        gamificationService.handleTimesheetUpdated(userEmail);
        logger.info("Timesheet created for user: {}", userEmail);
        return ResponseEntity.status(HttpStatus.CREATED).body(TimesheetDTO.fromEntity(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TimesheetDTO> updateTimesheet(@PathVariable Long id, @RequestBody TimesheetRequest request) {
        String userEmail = getCurrentUserEmail();

        return timesheetRepository.findByIdAndSubmittedBy(id, userEmail)
            .map(timesheet -> {
                timesheet.setWeek(request.getWeek());
                timesheet.setProjectId(request.getProjectId());
                timesheet.setProjectName(request.getProjectName());
                timesheet.setTotalHours(request.getTotalHours());
                timesheet.setHourlyRate(request.getHourlyRate());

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

                Timesheet updated = timesheetRepository.save(timesheet);
                gamificationService.handleTimesheetUpdated(userEmail);
                return ResponseEntity.ok(TimesheetDTO.fromEntity(updated));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateTimesheetStatus(
            @PathVariable Long id,
            @RequestBody StatusUpdateRequest request) {
        if (request.getStatus() == null || !VALID_STATUSES.contains(request.getStatus())) {
            return ResponseEntity.badRequest().body("status must be one of: " + VALID_STATUSES);
        }

        String userEmail = getCurrentUserEmail();
        return timesheetRepository.findByIdAndSubmittedBy(id, userEmail)
            .map(timesheet -> {
                timesheet.setStatus(request.getStatus());
                Timesheet updated = timesheetRepository.save(timesheet);
                gamificationService.handleTimesheetUpdated(updated.getSubmittedBy());
                return ResponseEntity.ok(TimesheetDTO.fromEntity(updated));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTimesheet(@PathVariable Long id) {
        String userEmail = getCurrentUserEmail();
        if (timesheetRepository.existsByIdAndSubmittedBy(id, userEmail)) {
            timesheetRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    public static class StatusUpdateRequest {
        private String status;
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }
}
