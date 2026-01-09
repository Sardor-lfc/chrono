package com.example.backend.milestone;

import com.example.backend.ProjectEntryRepository;
import com.example.backend.exception.ResourceNotFoundException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

// handles all milestone CRUD operations
@RestController
@RequestMapping("/api/milestones")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class MilestoneController {

    private static final Logger log = LoggerFactory.getLogger(MilestoneController.class);

    private final MilestoneRepository milestoneRepo;
    private final ProjectEntryRepository projectRepo;

    public MilestoneController(MilestoneRepository milestoneRepo, ProjectEntryRepository projectRepo) {
        this.milestoneRepo = milestoneRepo;
        this.projectRepo = projectRepo;
    }

    @GetMapping
    public ResponseEntity<List<MilestoneDTO>> getAll() {
        log.info("Fetching all milestones");
        var dtos = milestoneRepo.findAll().stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<MilestoneDTO>> getByProject(@PathVariable Long projectId) {
        log.info("Fetching milestones for project {}", projectId);
        validateProjectExists(projectId);

        var dtos = milestoneRepo.findByProjectIdOrderByDueDateAsc(projectId)
            .stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<MilestoneDTO> getById(@PathVariable Long id) {
        var milestone = findOrThrow(id);
        return ResponseEntity.ok(toDTO(milestone));
    }

    @PostMapping
    public ResponseEntity<MilestoneDTO> create(@RequestBody MilestoneDTO dto) {
        log.info("Creating milestone: {}", dto.getTitle());
        validateProjectExists(dto.getProjectId());

        var entity = toEntity(dto);
        entity.setId(null);

        // auto-increment order
        if (entity.getOrderIndex() == null || entity.getOrderIndex() == 0) {
            int maxOrder = milestoneRepo.findMaxOrderIndexByProjectId(dto.getProjectId());
            entity.setOrderIndex(maxOrder + 1);
        }

        entity.updateStatusFromDates();
        var saved = milestoneRepo.save(entity);
        log.info("Created milestone {}", saved.getId());

        return ResponseEntity.ok(toDTO(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<MilestoneDTO> update(@PathVariable Long id, @RequestBody MilestoneDTO dto) {
        log.info("Updating milestone {}", id);

        var existing = findOrThrow(id);
        existing.setTitle(dto.getTitle());
        existing.setDescription(dto.getDescription());
        existing.setDueDate(dto.getDueDate());

        if (dto.getOrderIndex() != null) existing.setOrderIndex(dto.getOrderIndex());
        if (dto.getStatus() != null) existing.setStatus(dto.getStatus());
        if (dto.getCompletedDate() != null) existing.setCompletedDate(dto.getCompletedDate());

        existing.updateStatusFromDates();
        existing.setUpdatedAt(LocalDateTime.now());

        return ResponseEntity.ok(toDTO(milestoneRepo.save(existing)));
    }

    @PatchMapping("/{id}/complete")
    public ResponseEntity<MilestoneDTO> complete(@PathVariable Long id) {
        log.info("Completing milestone {}", id);

        var milestone = findOrThrow(id);
        milestone.setStatus(MilestoneStatus.COMPLETED);
        milestone.setCompletedDate(LocalDate.now());
        milestone.setUpdatedAt(LocalDateTime.now());

        return ResponseEntity.ok(toDTO(milestoneRepo.save(milestone)));
    }

    @PatchMapping("/{id}/reopen")
    public ResponseEntity<MilestoneDTO> reopen(@PathVariable Long id) {
        log.info("Reopening milestone {}", id);

        var milestone = findOrThrow(id);
        milestone.setCompletedDate(null);
        milestone.updateStatusFromDates();
        milestone.setUpdatedAt(LocalDateTime.now());

        return ResponseEntity.ok(toDTO(milestoneRepo.save(milestone)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> delete(@PathVariable Long id) {
        log.info("Deleting milestone {}", id);
        findOrThrow(id);
        milestoneRepo.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Milestone deleted"));
    }

    @GetMapping("/upcoming")
    public ResponseEntity<List<MilestoneDTO>> getUpcoming(@RequestParam(defaultValue = "7") int days) {
        var today = LocalDate.now();
        var dtos = milestoneRepo.findUpcomingMilestones(today, today.plusDays(days))
            .stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/overdue")
    public ResponseEntity<List<MilestoneDTO>> getOverdue() {
        var dtos = milestoneRepo.findOverdueMilestones(LocalDate.now())
            .stream().map(this::toDTO).collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/project/{projectId}/stats")
    public ResponseEntity<Map<String, Object>> getStats(@PathVariable Long projectId) {
        validateProjectExists(projectId);

        long completed = milestoneRepo.countByProjectIdAndStatus(projectId, MilestoneStatus.COMPLETED);
        long pending = milestoneRepo.countByProjectIdAndStatus(projectId, MilestoneStatus.PENDING);
        long upcoming = milestoneRepo.countByProjectIdAndStatus(projectId, MilestoneStatus.UPCOMING);
        long overdue = milestoneRepo.countByProjectIdAndStatus(projectId, MilestoneStatus.OVERDUE);

        return ResponseEntity.ok(Map.of(
            "completed", completed,
            "pending", pending,
            "upcoming", upcoming,
            "overdue", overdue,
            "total", completed + pending + upcoming + overdue
        ));
    }

    // helper methods

    private Milestone findOrThrow(Long id) {
        return milestoneRepo.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Milestone", "id", id));
    }

    private void validateProjectExists(Long projectId) {
        if (!projectRepo.existsById(projectId)) {
            throw new ResourceNotFoundException("Project", "id", projectId);
        }
    }

    private MilestoneDTO toDTO(Milestone m) {
        var dto = new MilestoneDTO();
        dto.setId(m.getId());
        dto.setProjectId(m.getProjectId());
        dto.setTitle(m.getTitle());
        dto.setDescription(m.getDescription());
        dto.setStatus(m.getStatus());
        dto.setDueDate(m.getDueDate());
        dto.setCompletedDate(m.getCompletedDate());
        dto.setOrderIndex(m.getOrderIndex());
        dto.setCreatedAt(m.getCreatedAt());
        dto.setUpdatedAt(m.getUpdatedAt());
        dto.setOverdue(m.isOverdue());
        dto.setDaysUntilDue(m.getDaysUntilDue());

        projectRepo.findById(m.getProjectId()).ifPresent(p -> dto.setProjectName(p.getName()));
        return dto;
    }

    private Milestone toEntity(MilestoneDTO dto) {
        var m = new Milestone();
        m.setProjectId(dto.getProjectId());
        m.setTitle(dto.getTitle());
        m.setDescription(dto.getDescription());
        m.setStatus(dto.getStatus() != null ? dto.getStatus() : MilestoneStatus.UPCOMING);
        m.setDueDate(dto.getDueDate());
        m.setCompletedDate(dto.getCompletedDate());
        m.setOrderIndex(dto.getOrderIndex() != null ? dto.getOrderIndex() : 0);
        return m;
    }
}
