package com.example.backend;

import com.example.backend.exception.ResourceNotFoundException;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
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

    // Helper method to convert Entity to DTO (for sending to frontend)
    private ProjectDTO convertToDTO(ProjectEntry entity) {
        ProjectDTO dto = new ProjectDTO();
        dto.setId(entity.getId());
        dto.setName(entity.getName());
        dto.setBudgetHours(entity.getBudgetHours());
        dto.setClient(entity.getClient());

        // Use the new relationship-based approach
        dto.setTasks(entity.getProjectTaskNames());

        dto.setHourlyRate(entity.getHourlyRate());
        dto.setTeam(entity.getTeam());
        dto.setStatus(entity.getStatus());
        dto.setLastActivity(entity.getLastActivity());
        dto.setTimeSpent(entity.getTimeSpent());
        dto.setBudgetUsed(entity.getBudgetUsed());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());

        // time tracking fields for calendar display
        dto.setStartTime(entity.getStartTime());
        dto.setEndTime(entity.getEndTime());
        dto.setDescription(entity.getDescription());
        // convert LocalDate to String for frontend
        if (entity.getEntryDate() != null) {
            dto.setEntryDate(entity.getEntryDate().toString());
        }

        return dto;
    }

    // Helper method to convert DTO to Entity (for saving to database)
    private ProjectEntry convertToEntity(ProjectDTO dto) {
        ProjectEntry entity = new ProjectEntry();
        entity.setId(dto.getId());
        entity.setName(dto.getName());
        entity.setBudgetHours(dto.getBudgetHours());
        entity.setClient(dto.getClient());

        // Use the new relationship-based approach
        entity.setProjectTasksFromNames(dto.getTasks());

        entity.setHourlyRate(dto.getHourlyRate());
        entity.setTeam(dto.getTeam());
        entity.setStatus(dto.getStatus());
        entity.setLastActivity(dto.getLastActivity());
        entity.setTimeSpent(dto.getTimeSpent());
        entity.setBudgetUsed(dto.getBudgetUsed());
        entity.setCreatedAt(dto.getCreatedAt());
        entity.setUpdatedAt(dto.getUpdatedAt());

        // time tracking fields for calendar display
        entity.setStartTime(dto.getStartTime());
        entity.setEndTime(dto.getEndTime());
        entity.setDescription(dto.getDescription());
        // convert String to LocalDate for database
        if (dto.getEntryDate() != null && !dto.getEntryDate().isEmpty()) {
            entity.setEntryDate(LocalDate.parse(dto.getEntryDate()));
        }

        return entity;
    }

    @PostMapping
    @CacheEvict(value = {"projects", "distinctClients"}, allEntries = true)
    public ResponseEntity<ProjectDTO> createProjectEntry(@RequestBody ProjectDTO entryDTO) {
        logger.info("Received project entry:");
        logger.info("Name: {}", entryDTO.getName());
        logger.info("Budget Hours: {}", entryDTO.getBudgetHours());
        logger.info("Client: {}", entryDTO.getClient());
        logger.info("Tasks: {}", entryDTO.getTasks());
        logger.info("Hourly Rate: {}", entryDTO.getHourlyRate());
        logger.info("Team: {}", entryDTO.getTeam());
        
        // Convert DTO to Entity and save to database
        ProjectEntry entity = convertToEntity(entryDTO);
        entity.setId(null); // Let database generate ID
        entity.setLastActivity(LocalDateTime.now().toString());
        ProjectEntry savedEntity = projectEntryRepository.save(entity);
        
        // Convert saved Entity back to DTO for response
        ProjectDTO savedDTO = convertToDTO(savedEntity);
        
        logger.info("Project entry saved with ID: {}", savedDTO.getId());
        return ResponseEntity.ok(savedDTO);
    }

    @GetMapping
    public ResponseEntity<?> getAllProjectEntries(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String client,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(required = false) Boolean paginated) {

        // Support non-paginated for backward compatibility
        if (paginated != null && !paginated) {
            List<ProjectEntry> entities = projectEntryRepository.findProjectsWithFilters(status, client);
            List<ProjectDTO> dtos = entities.stream()
                    .map(this::convertToDTO)
                    .collect(Collectors.toList());

            logger.info("Fetching filtered project entries (non-paginated). Count: {}", dtos.size());
            return ResponseEntity.ok(dtos);
        }

        // Paginated response
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());
        Page<ProjectEntry> pageResult = projectEntryRepository.findAll(pageable);

        List<ProjectDTO> dtos = pageResult.getContent().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        Map<String, Object> response = new HashMap<>();
        response.put("content", dtos);
        response.put("currentPage", pageResult.getNumber());
        response.put("totalItems", pageResult.getTotalElements());
        response.put("totalPages", pageResult.getTotalPages());

        logger.info("Fetching project entries page {} of {}. Items: {}",
                    pageResult.getNumber(), pageResult.getTotalPages(), dtos.size());

        return ResponseEntity.ok(response);
    }

    @GetMapping("/clients")
    @Cacheable(value = "distinctClients")
    public ResponseEntity<List<String>> getAllClients() {
        List<String> clients = projectEntryRepository.findDistinctClients();

        logger.info("Fetching unique clients. Count: {}", clients.size());
        return ResponseEntity.ok(clients);
    }

    @PutMapping("/{id}")
    @CacheEvict(value = {"projects", "distinctClients"}, allEntries = true)
    public ResponseEntity<ProjectDTO> updateProjectEntry(@PathVariable Long id, @RequestBody ProjectDTO updatedEntryDTO) {
        logger.info("Updating project entry with ID: {}", id);

        ProjectEntry existingEntry = projectEntryRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Project", "id", id));

        // Convert DTO to Entity for database
        ProjectEntry entity = convertToEntity(updatedEntryDTO);
        entity.setId(id);
        entity.setUpdatedAt(LocalDateTime.now());
        entity.setLastActivity(LocalDateTime.now().toString());
        ProjectEntry savedEntity = projectEntryRepository.save(entity);

        ProjectDTO savedDTO = convertToDTO(savedEntity);
        logger.info("Project entry updated: {}", savedDTO.getName());
        return ResponseEntity.ok(savedDTO);
    }

    @DeleteMapping("/{id}")
    @CacheEvict(value = {"projects", "distinctClients"}, allEntries = true)
    public ResponseEntity<Map<String, String>> deleteProjectEntry(@PathVariable Long id) {
        logger.info("Deleting project entry with ID: {}", id);

        if (!projectEntryRepository.existsById(id)) {
            throw new ResourceNotFoundException("Project", "id", id);
        }

        projectEntryRepository.deleteById(id);
        logger.info("Project entry deleted successfully");
        return ResponseEntity.ok(Map.of("message", "Project deleted successfully"));
    }
}
