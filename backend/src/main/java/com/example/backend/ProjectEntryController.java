package com.example.backend;

import com.example.backend.exception.ResourceNotFoundException;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class ProjectEntryController {

    private static final Logger logger = LoggerFactory.getLogger(ProjectEntryController.class);
    private final ProjectEntryRepository projectEntryRepository;

    public ProjectEntryController(ProjectEntryRepository projectEntryRepository) {
        this.projectEntryRepository = projectEntryRepository;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    private ProjectDTO convertToDTO(ProjectEntry entity) {
        ProjectDTO dto = new ProjectDTO();
        dto.setId(entity.getId());
        dto.setName(entity.getName());
        dto.setBudgetHours(entity.getBudgetHours());
        dto.setClient(entity.getClient());
        dto.setTasks(entity.getProjectTaskNames());
        dto.setHourlyRate(entity.getHourlyRate());
        dto.setTeam(entity.getTeam());
        dto.setStatus(entity.getStatus());
        dto.setLastActivity(entity.getLastActivity());
        dto.setTimeSpent(entity.getTimeSpent());
        dto.setBudgetUsed(entity.getBudgetUsed());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        dto.setStartTime(entity.getStartTime());
        dto.setEndTime(entity.getEndTime());
        dto.setDescription(entity.getDescription());
        if (entity.getEntryDate() != null) {
            dto.setEntryDate(entity.getEntryDate().toString());
        }
        return dto;
    }

    private ProjectEntry convertToEntity(ProjectDTO dto) {
        ProjectEntry entity = new ProjectEntry();
        entity.setId(dto.getId());
        entity.setName(dto.getName());
        entity.setBudgetHours(dto.getBudgetHours());
        entity.setClient(dto.getClient());
        entity.setProjectTasksFromNames(dto.getTasks());
        entity.setHourlyRate(dto.getHourlyRate());
        entity.setTeam(dto.getTeam());
        entity.setStatus(dto.getStatus());
        entity.setLastActivity(dto.getLastActivity());
        entity.setTimeSpent(dto.getTimeSpent());
        entity.setBudgetUsed(dto.getBudgetUsed());
        entity.setCreatedAt(dto.getCreatedAt());
        entity.setUpdatedAt(dto.getUpdatedAt());
        entity.setStartTime(dto.getStartTime());
        entity.setEndTime(dto.getEndTime());
        entity.setDescription(dto.getDescription());
        if (dto.getEntryDate() != null && !dto.getEntryDate().isEmpty()) {
            entity.setEntryDate(LocalDate.parse(dto.getEntryDate()));
        }
        return entity;
    }

    @PostMapping
    @CacheEvict(value = {"projects", "distinctClients"}, allEntries = true)
    public ResponseEntity<ProjectDTO> createProjectEntry(@RequestBody ProjectDTO entryDTO) {
        String userEmail = getCurrentUserEmail();
        logger.info("Creating project for user: {}", userEmail);

        ProjectEntry entity = convertToEntity(entryDTO);
        entity.setId(null);
        entity.setUserEmail(userEmail);
        entity.setLastActivity(LocalDateTime.now().toString());

        ProjectEntry saved = projectEntryRepository.save(entity);
        logger.info("Project saved with ID: {}", saved.getId());
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @GetMapping
    public ResponseEntity<?> getAllProjectEntries(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String client,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(required = false) Boolean paginated) {

        String userEmail = getCurrentUserEmail();

        if (paginated != null && !paginated) {
            List<ProjectEntry> entities = projectEntryRepository.findByUserEmailWithFilters(userEmail, status, client);
            List<ProjectDTO> dtos = entities.stream()
                    .map(this::convertToDTO)
                    .collect(Collectors.toList());
            return ResponseEntity.ok(dtos);
        }

        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());
        Page<ProjectEntry> pageResult = projectEntryRepository.findByUserEmail(userEmail, pageable);

        List<ProjectDTO> dtos = pageResult.getContent().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        Map<String, Object> response = new HashMap<>();
        response.put("content", dtos);
        response.put("currentPage", pageResult.getNumber());
        response.put("totalItems", pageResult.getTotalElements());
        response.put("totalPages", pageResult.getTotalPages());

        return ResponseEntity.ok(response);
    }

    @GetMapping("/clients")
    public ResponseEntity<List<String>> getAllClients() {
        String userEmail = getCurrentUserEmail();
        List<String> clients = projectEntryRepository.findDistinctClientsByUserEmail(userEmail);
        return ResponseEntity.ok(clients);
    }

    @PutMapping("/{id}")
    @CacheEvict(value = {"projects", "distinctClients"}, allEntries = true)
    public ResponseEntity<ProjectDTO> updateProjectEntry(@PathVariable Long id, @RequestBody ProjectDTO updatedEntryDTO) {
        String userEmail = getCurrentUserEmail();

        ProjectEntry existing = projectEntryRepository.findByIdAndUserEmail(id, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", id));

        ProjectEntry entity = convertToEntity(updatedEntryDTO);
        entity.setId(id);
        entity.setUserEmail(userEmail);
        entity.setUpdatedAt(LocalDateTime.now());
        entity.setLastActivity(LocalDateTime.now().toString());

        ProjectEntry saved = projectEntryRepository.save(entity);
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @DeleteMapping("/{id}")
    @CacheEvict(value = {"projects", "distinctClients"}, allEntries = true)
    public ResponseEntity<Map<String, String>> deleteProjectEntry(@PathVariable Long id) {
        String userEmail = getCurrentUserEmail();

        if (!projectEntryRepository.existsByIdAndUserEmail(id, userEmail)) {
            throw new ResourceNotFoundException("Project", "id", id);
        }

        projectEntryRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Project deleted successfully"));
    }
}
