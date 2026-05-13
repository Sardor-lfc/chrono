package com.example.backend.milestone;

import com.example.backend.ProjectEntry;
import com.example.backend.ProjectEntryRepository;
import com.example.backend.exception.ResourceNotFoundException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/milestones")
public class MilestoneController {

    private static final Logger log = LoggerFactory.getLogger(MilestoneController.class);

    private final MilestoneRepository milestoneRepo;
    private final ProjectEntryRepository projectRepo;

    public MilestoneController(MilestoneRepository milestoneRepo, ProjectEntryRepository projectRepo) {
        this.milestoneRepo = milestoneRepo;
        this.projectRepo = projectRepo;
    }

    private String currentUser() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    // milestone has no user_email of its own, so ownership is checked through the parent project
    private ProjectEntry ownedProject(Long projectId) {
        return projectRepo.findByIdAndUserEmail(projectId, currentUser())
            .orElseThrow(() -> new ResourceNotFoundException("Project", "id", projectId));
    }

    private Milestone ownedMilestone(Long id) {
        Milestone m = milestoneRepo.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Milestone", "id", id));
        ownedProject(m.getProjectId());
        return m;
    }

    @GetMapping
    public ResponseEntity<List<MilestoneDTO>> getAll() {
        String email = currentUser();
        // get every project the user owns then load milestones for those project ids
        List<Long> projectIds = projectRepo.findByUserEmail(email, org.springframework.data.domain.Pageable.unpaged())
            .map(ProjectEntry::getId).getContent();

        if (projectIds.isEmpty()) {
            return ResponseEntity.ok(List.of());
        }

        Map<Long, String> projectNames = projectIds.stream()
            .collect(HashMap::new,
                (m, pid) -> projectRepo.findById(pid).ifPresent(p -> m.put(pid, p.getName())),
                HashMap::putAll);

        List<MilestoneDTO> dtos = milestoneRepo.findByProjectIdIn(projectIds).stream()
            .map(m -> toDTO(m, projectNames.get(m.getProjectId())))
            .collect(Collectors.toList());

        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/project/{projectId}")
    public ResponseEntity<List<MilestoneDTO>> getByProject(@PathVariable Long projectId) {
        ProjectEntry project = ownedProject(projectId);
        List<MilestoneDTO> dtos = milestoneRepo.findByProjectIdOrderByDueDateAsc(projectId).stream()
            .map(m -> toDTO(m, project.getName()))
            .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<MilestoneDTO> getById(@PathVariable Long id) {
        Milestone m = ownedMilestone(id);
        return ResponseEntity.ok(toDTO(m, projectName(m.getProjectId())));
    }

    @PostMapping
    public ResponseEntity<MilestoneDTO> create(@RequestBody MilestoneDTO dto) {
        ProjectEntry project = ownedProject(dto.getProjectId());

        Milestone entity = toEntity(dto);
        entity.setId(null);

        if (entity.getOrderIndex() == null || entity.getOrderIndex() == 0) {
            int maxOrder = milestoneRepo.findMaxOrderIndexByProjectId(dto.getProjectId());
            entity.setOrderIndex(maxOrder + 1);
        }

        entity.updateStatusFromDates();
        Milestone saved = milestoneRepo.save(entity);
        log.info("Milestone {} created for project {}", saved.getId(), project.getId());

        return ResponseEntity.ok(toDTO(saved, project.getName()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<MilestoneDTO> update(@PathVariable Long id, @RequestBody MilestoneDTO dto) {
        Milestone existing = ownedMilestone(id);

        existing.setTitle(dto.getTitle());
        existing.setDescription(dto.getDescription());
        existing.setDueDate(dto.getDueDate());
        if (dto.getOrderIndex() != null) existing.setOrderIndex(dto.getOrderIndex());
        if (dto.getStatus() != null) existing.setStatus(dto.getStatus());
        if (dto.getCompletedDate() != null) existing.setCompletedDate(dto.getCompletedDate());

        existing.updateStatusFromDates();
        existing.setUpdatedAt(LocalDateTime.now());

        return ResponseEntity.ok(toDTO(milestoneRepo.save(existing), projectName(existing.getProjectId())));
    }

    @PatchMapping("/{id}/complete")
    public ResponseEntity<MilestoneDTO> complete(@PathVariable Long id) {
        Milestone m = ownedMilestone(id);
        m.setStatus(MilestoneStatus.COMPLETED);
        m.setCompletedDate(LocalDate.now());
        m.setUpdatedAt(LocalDateTime.now());
        return ResponseEntity.ok(toDTO(milestoneRepo.save(m), projectName(m.getProjectId())));
    }

    @PatchMapping("/{id}/reopen")
    public ResponseEntity<MilestoneDTO> reopen(@PathVariable Long id) {
        Milestone m = ownedMilestone(id);
        m.setCompletedDate(null);
        m.updateStatusFromDates();
        m.setUpdatedAt(LocalDateTime.now());
        return ResponseEntity.ok(toDTO(milestoneRepo.save(m), projectName(m.getProjectId())));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> delete(@PathVariable Long id) {
        Milestone m = ownedMilestone(id);
        milestoneRepo.deleteById(m.getId());
        return ResponseEntity.ok(Map.of("message", "Milestone deleted"));
    }

    @GetMapping("/upcoming")
    public ResponseEntity<List<MilestoneDTO>> getUpcoming(@RequestParam(defaultValue = "7") int days) {
        List<Long> projectIds = ownedProjectIds();
        if (projectIds.isEmpty()) return ResponseEntity.ok(List.of());

        LocalDate today = LocalDate.now();
        List<MilestoneDTO> dtos = milestoneRepo.findUpcomingForProjects(projectIds, today, today.plusDays(days)).stream()
            .map(m -> toDTO(m, projectName(m.getProjectId())))
            .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/overdue")
    public ResponseEntity<List<MilestoneDTO>> getOverdue() {
        List<Long> projectIds = ownedProjectIds();
        if (projectIds.isEmpty()) return ResponseEntity.ok(List.of());

        List<MilestoneDTO> dtos = milestoneRepo.findOverdueForProjects(projectIds, LocalDate.now()).stream()
            .map(m -> toDTO(m, projectName(m.getProjectId())))
            .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/project/{projectId}/stats")
    public ResponseEntity<Map<String, Object>> getStats(@PathVariable Long projectId) {
        ownedProject(projectId);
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

    private List<Long> ownedProjectIds() {
        return projectRepo.findByUserEmail(currentUser(), org.springframework.data.domain.Pageable.unpaged())
            .map(ProjectEntry::getId).getContent();
    }

    private String projectName(Long projectId) {
        return projectRepo.findById(projectId).map(ProjectEntry::getName).orElse(null);
    }

    private MilestoneDTO toDTO(Milestone m, String projectName) {
        MilestoneDTO dto = new MilestoneDTO();
        dto.setId(m.getId());
        dto.setProjectId(m.getProjectId());
        dto.setProjectName(projectName);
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
        return dto;
    }

    private Milestone toEntity(MilestoneDTO dto) {
        Milestone m = new Milestone();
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
