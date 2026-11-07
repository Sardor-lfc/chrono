package com.example.backend;

import com.example.demo.config.CurrentUser;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/projects")
public class ProjectEntryController {

    private static final Logger logger = LoggerFactory.getLogger(ProjectEntryController.class);

    private final ProjectService projectService;
    private final ProjectMapper mapper;
    private final CurrentUser currentUser;

    public ProjectEntryController(ProjectService projectService, ProjectMapper mapper, CurrentUser currentUser) {
        this.projectService = projectService;
        this.mapper = mapper;
        this.currentUser = currentUser;
    }

    @PostMapping
    public ResponseEntity<ProjectDTO> createProjectEntry(@RequestBody ProjectDTO dto) {
        String userEmail = currentUser.email();
        logger.info("Creating project for user: {}", userEmail);
        ProjectEntry saved = projectService.create(dto, userEmail);
        logger.info("Project saved with ID: {}", saved.getId());
        return ResponseEntity.ok(mapper.toDto(saved));
    }

    @GetMapping
    public ResponseEntity<?> getAllProjectEntries(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String client,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(required = false) Boolean paginated) {

        String userEmail = currentUser.email();

        if (paginated != null && !paginated) {
            if (status == null && client == null) {
                return ResponseEntity.ok(projectService.listAll(userEmail));
            }
            List<ProjectDTO> dtos = projectService.listFiltered(userEmail, status, client).stream()
                    .map(mapper::toDto)
                    .collect(Collectors.toList());
            return ResponseEntity.ok(dtos);
        }

        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());
        return ResponseEntity.ok(PageResponse.of(projectService.listPaged(userEmail, pageable), mapper::toDto));
    }

    @GetMapping("/clients")
    public ResponseEntity<List<String>> getAllClients() {
        return ResponseEntity.ok(projectService.listClients(currentUser.email()));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProjectDTO> updateProjectEntry(@PathVariable Long id, @RequestBody ProjectDTO dto) {
        ProjectEntry saved = projectService.update(id, dto, currentUser.email());
        return ResponseEntity.ok(mapper.toDto(saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteProjectEntry(@PathVariable Long id) {
        projectService.delete(id, currentUser.email());
        return ResponseEntity.ok(Map.of("message", "Project deleted successfully"));
    }
}
