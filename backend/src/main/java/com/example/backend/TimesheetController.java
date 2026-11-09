package com.example.backend;

import com.example.demo.config.CurrentUser;
import java.util.List;
import java.util.stream.Collectors;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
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

    private final TimesheetService timesheets;
    private final CurrentUser currentUser;

    public TimesheetController(TimesheetService timesheets, CurrentUser currentUser) {
        this.timesheets = timesheets;
        this.currentUser = currentUser;
    }

    @GetMapping
    public ResponseEntity<List<TimesheetDTO>> getAllTimesheets() {
        return ResponseEntity.ok(toDtos(timesheets.listAll(currentUser.email())));
    }

    @GetMapping("/{id}")
    public ResponseEntity<TimesheetDTO> getTimesheetById(@PathVariable Long id) {
        return timesheets.find(id, currentUser.email())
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
        return ResponseEntity.ok(toDtos(timesheets.listByStatus(currentUser.email(), parsed)));
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<TimesheetDTO>> getTimesheetsByProject(@PathVariable Long projectId) {
        return ResponseEntity.ok(toDtos(timesheets.listByProject(currentUser.email(), projectId)));
    }

    @PostMapping
    public ResponseEntity<TimesheetDTO> createTimesheet(@RequestBody TimesheetRequest request) {
        String userEmail = currentUser.email();
        Timesheet saved = timesheets.create(request, userEmail);
        logger.info("Timesheet created for user: {}", userEmail);
        return ResponseEntity.status(HttpStatus.CREATED).body(TimesheetDTO.fromEntity(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TimesheetDTO> updateTimesheet(@PathVariable Long id, @RequestBody TimesheetRequest request) {
        return timesheets.update(id, request, currentUser.email())
            .map(ts -> ResponseEntity.ok(TimesheetDTO.fromEntity(ts)))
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

        try {
            return timesheets.changeStatus(id, target, currentUser.email())
                .<ResponseEntity<?>>map(ts -> ResponseEntity.ok(TimesheetDTO.fromEntity(ts)))
                .orElse(ResponseEntity.notFound().build());
        } catch (IllegalStateException err) {
            return ResponseEntity.unprocessableEntity().body(err.getMessage());
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTimesheet(@PathVariable Long id) {
        return timesheets.delete(id, currentUser.email())
            ? ResponseEntity.noContent().build()
            : ResponseEntity.notFound().build();
    }

    private List<TimesheetDTO> toDtos(List<Timesheet> list) {
        return list.stream().map(TimesheetDTO::fromEntity).collect(Collectors.toList());
    }

    public static class StatusUpdateRequest {
        private String status;
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
    }
}
