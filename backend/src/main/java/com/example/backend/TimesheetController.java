package com.example.backend;

import com.example.backend.gamification.service.GamificationService;
import java.util.List;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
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
public class TimesheetController {

    private static final Logger logger = LoggerFactory.getLogger(TimesheetController.class);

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
        List<TimesheetDTO> dtos = timesheetRepository.findBySubmittedBy(userEmail).stream()
            .map(TimesheetDTO::fromEntity)
            .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TimesheetDTO> getTimesheetById(@PathVariable Long id) {
        String userEmail = getCurrentUserEmail();
        return timesheetRepository.findByIdAndSubmittedBy(id, userEmail)
            .map(ts -> ResponseEntity.ok(TimesheetDTO.fromEntity(ts)))
            .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<?> getTimesheetsByStatus(@PathVariable String status) {
        TimesheetStatus parsed;
        try {
            parsed = TimesheetStatus.fromWire(status);
        } catch (IllegalArgumentException err) {
            return ResponseEntity.badRequest().body("unknown status: " + status);
        }
        String userEmail = getCurrentUserEmail();
        List<TimesheetDTO> dtos = timesheetRepository.findBySubmittedByAndStatus(userEmail, parsed).stream()
            .map(TimesheetDTO::fromEntity)
            .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<TimesheetDTO>> getTimesheetsByProject(@PathVariable Long projectId) {
        String userEmail = getCurrentUserEmail();
        List<TimesheetDTO> dtos = timesheetRepository.findBySubmittedByAndProjectId(userEmail, projectId).stream()
            .map(TimesheetDTO::fromEntity)
            .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @PostMapping
    public ResponseEntity<TimesheetDTO> createTimesheet(@RequestBody TimesheetRequest request) {
        String userEmail = getCurrentUserEmail();
        Timesheet ts = buildTimesheet(request, userEmail);
        Timesheet saved = timesheetRepository.save(ts);
        gamificationService.handleTimesheetUpdated(userEmail);
        logger.info("Timesheet created for user: {}", userEmail);
        return ResponseEntity.status(HttpStatus.CREATED).body(TimesheetDTO.fromEntity(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TimesheetDTO> updateTimesheet(@PathVariable Long id, @RequestBody TimesheetRequest request) {
        String userEmail = getCurrentUserEmail();
        return timesheetRepository.findByIdAndSubmittedBy(id, userEmail)
            .map(ts -> {
                ts.setWeek(request.getWeek());
                ts.setProjectId(request.getProjectId());
                ts.setProjectName(request.getProjectName());
                ts.setTotalHours(request.getTotalHours());
                ts.setHourlyRate(request.getHourlyRate());
                replaceEntries(ts, request);
                Timesheet updated = timesheetRepository.save(ts);
                gamificationService.handleTimesheetUpdated(userEmail);
                return ResponseEntity.ok(TimesheetDTO.fromEntity(updated));
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateTimesheetStatus(@PathVariable Long id,
                                                   @RequestBody StatusUpdateRequest request) {
        TimesheetStatus target;
        try {
            target = TimesheetStatus.fromWire(request.getStatus());
        } catch (IllegalArgumentException err) {
            return ResponseEntity.badRequest().body("status must be one of: pending, approved, rejected");
        }
        if (target == null) {
            return ResponseEntity.badRequest().body("status is required");
        }

        String userEmail = getCurrentUserEmail();
        return timesheetRepository.findByIdAndSubmittedBy(id, userEmail)
            .map(ts -> {
                try {
                    applyStatus(ts, target);
                } catch (IllegalStateException err) {
                    return ResponseEntity.unprocessableEntity().body(err.getMessage());
                }
                Timesheet saved = timesheetRepository.save(ts);
                gamificationService.handleTimesheetUpdated(saved.getSubmittedBy());
                return ResponseEntity.ok(TimesheetDTO.fromEntity(saved));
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

    private Timesheet buildTimesheet(TimesheetRequest request, String userEmail) {
        Timesheet ts = new Timesheet(
            request.getWeek(),
            request.getProjectId(),
            request.getProjectName(),
            request.getTotalHours(),
            request.getHourlyRate(),
            userEmail
        );
        replaceEntries(ts, request);
        return ts;
    }

    private void replaceEntries(Timesheet ts, TimesheetRequest request) {
        ts.getEntries().clear();
        if (request.getBreakdown() == null) return;
        for (TimesheetEntryDTO dto : request.getBreakdown()) {
            ts.addEntry(new TimesheetEntry(dto.getDate(), dto.getHours(), dto.getTask()));
        }
    }

    private void applyStatus(Timesheet ts, TimesheetStatus target) {
        switch (target) {
            case APPROVED -> ts.approve();
            case REJECTED -> ts.reject();
            case PENDING -> {
                if (ts.getStatus() != TimesheetStatus.PENDING) {
                    throw new IllegalStateException("cannot revert " + ts.getStatus().wire() + " timesheet to pending");
                }
            }
        }
    }

    public static class StatusUpdateRequest {
        private String status;
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }
}
