package com.example.backend;

import com.example.backend.gamification.service.GamificationService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TimesheetService {

    private final TimesheetRepository repo;
    private final GamificationService gamification;

    public TimesheetService(TimesheetRepository repo, GamificationService gamification) {
        this.repo = repo;
        this.gamification = gamification;
    }

    public List<Timesheet> listAll(String userEmail) {
        return repo.findBySubmittedBy(userEmail);
    }

    public List<Timesheet> listByStatus(String userEmail, TimesheetStatus status) {
        return repo.findBySubmittedByAndStatus(userEmail, status);
    }

    public List<Timesheet> listByProject(String userEmail, Long projectId) {
        return repo.findBySubmittedByAndProjectId(userEmail, projectId);
    }

    public Optional<Timesheet> find(Long id, String userEmail) {
        return repo.findByIdAndSubmittedBy(id, userEmail);
    }

    public Timesheet create(TimesheetRequest request, String userEmail) {
        Timesheet ts = new Timesheet(
            request.getWeek(),
            request.getProjectId(),
            request.getProjectName(),
            request.getTotalHours(),
            request.getHourlyRate(),
            userEmail
        );
        replaceEntries(ts, request);
        Timesheet saved = repo.save(ts);
        gamification.handleTimesheetUpdated(userEmail);
        return saved;
    }

    public Optional<Timesheet> update(Long id, TimesheetRequest request, String userEmail) {
        return find(id, userEmail).map(ts -> {
            ts.setWeek(request.getWeek());
            ts.setProjectId(request.getProjectId());
            ts.setProjectName(request.getProjectName());
            ts.setTotalHours(request.getTotalHours());
            ts.setHourlyRate(request.getHourlyRate());
            replaceEntries(ts, request);
            Timesheet saved = repo.save(ts);
            gamification.handleTimesheetUpdated(userEmail);
            return saved;
        });
    }

    // throws IllegalStateException when the entity refuses the transition
    public Optional<Timesheet> changeStatus(Long id, TimesheetStatus target, String userEmail) {
        return find(id, userEmail).map(ts -> {
            applyStatus(ts, target);
            Timesheet saved = repo.save(ts);
            gamification.handleTimesheetUpdated(saved.getSubmittedBy());
            return saved;
        });
    }

    public boolean delete(Long id, String userEmail) {
        if (!repo.existsByIdAndSubmittedBy(id, userEmail)) return false;
        repo.deleteById(id);
        return true;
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
}
