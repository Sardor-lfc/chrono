package com.example.backend;

import org.springframework.cache.annotation.CacheEvict;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/projects")
public class ProjectEntryController {

    private static final Logger logger = LoggerFactory.getLogger(ProjectEntryController.class);

    private final ProjectService projectService;
    private final ProjectMapper mapper;

    public ProjectEntryController(ProjectService projectService, ProjectMapper mapper) {
        this.projectService = projectService;
        this.mapper = mapper;
    }

    private String currentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @PostMapping
    @CacheEvict(value = {"projects", "distinctClients"}, allEntries = true)
    public ResponseEntity<ProjectDTO> createProjectEntry(@RequestBody ProjectDTO dto) {
        String userEmail = currentUserEmail();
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

        String userEmail = currentUserEmail();

        if (paginated != null && !paginated) {
            List<ProjectDTO> dtos = projectService.listFiltered(userEmail, status, client).stream()
                    .map(mapper::toDto)
                    .collect(Collectors.toList());
            return ResponseEntity.ok(dtos);
        }

        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());
        Page<ProjectEntry> result = projectService.listPaged(userEmail, pageable);

        List<ProjectDTO> dtos = result.getContent().stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());

        Map<String, Object> response = new HashMap<>();
        response.put("content", dtos);
        response.put("currentPage", result.getNumber());
        response.put("totalItems", result.getTotalElements());
        response.put("totalPages", result.getTotalPages());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/clients")
    public ResponseEntity<List<String>> getAllClients() {
        return ResponseEntity.ok(projectService.listClients(currentUserEmail()));
    }

    @PutMapping("/{id}")
    @CacheEvict(value = {"projects", "distinctClients"}, allEntries = true)
    public ResponseEntity<ProjectDTO> updateProjectEntry(@PathVariable Long id, @RequestBody ProjectDTO dto) {
        ProjectEntry saved = projectService.update(id, dto, currentUserEmail());
        return ResponseEntity.ok(mapper.toDto(saved));
    }

    @DeleteMapping("/{id}")
    @CacheEvict(value = {"projects", "distinctClients"}, allEntries = true)
    public ResponseEntity<Map<String, String>> deleteProjectEntry(@PathVariable Long id) {
        projectService.delete(id, currentUserEmail());
        return ResponseEntity.ok(Map.of("message", "Project deleted successfully"));
    }
}
