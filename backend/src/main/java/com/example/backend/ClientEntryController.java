package com.example.backend;

import com.example.backend.exception.ResourceNotFoundException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/clients")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}") // allow frontend requests
public class ClientEntryController {

    private static final Logger logger = LoggerFactory.getLogger(ClientEntryController.class);
    
    private final ClientEntryRepository clientEntryRepository;

    public ClientEntryController(ClientEntryRepository clientEntryRepository) {
        this.clientEntryRepository = clientEntryRepository;
    }

    // Helper method to convert Entity to DTO
    private ClientEntryDTO convertToDTO(ClientEntry entity) {
        ClientEntryDTO dto = new ClientEntryDTO();
        dto.setId(entity.getId());
        dto.setClientName(entity.getClientName());
        dto.setMaxHours(entity.getMaxHours());
        dto.setHourlyRate(entity.getHourlyRate());
        dto.setProjects(entity.getProjects());
        dto.setTeam(entity.getTeam());
        dto.setStatus(entity.getStatus());
        dto.setStartTime(entity.getStartTime());
        dto.setEndTime(entity.getEndTime());
        dto.setDescription(entity.getDescription());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        // convert LocalDate to String for frontend
        if (entity.getEntryDate() != null) {
            dto.setEntryDate(entity.getEntryDate().toString());
        }
        return dto;
    }

    // Helper method to convert DTO to Entity
    private ClientEntry convertToEntity(ClientEntryDTO dto) {
        ClientEntry entity = new ClientEntry();
        entity.setId(dto.getId());
        entity.setClientName(dto.getClientName());
        entity.setMaxHours(dto.getMaxHours());
        entity.setHourlyRate(dto.getHourlyRate());
        entity.setProjects(dto.getProjects());
        entity.setTeam(dto.getTeam());
        entity.setStatus(dto.getStatus());
        entity.setStartTime(dto.getStartTime());
        entity.setEndTime(dto.getEndTime());
        entity.setDescription(dto.getDescription());
        // convert String to LocalDate for database
        if (dto.getEntryDate() != null && !dto.getEntryDate().isEmpty()) {
            entity.setEntryDate(LocalDate.parse(dto.getEntryDate()));
        }
        if (dto.getCreatedAt() != null) {
            entity.setCreatedAt(dto.getCreatedAt());
        }
        if (dto.getUpdatedAt() != null) {
            entity.setUpdatedAt(dto.getUpdatedAt());
        }
        return entity;
    }

    @PostMapping
    public ResponseEntity<ClientEntryDTO> createClientEntry(@RequestBody ClientEntryDTO entry) {
        logger.info("Received client entry:");
        logger.info("Client Name: {}", entry.getClientName());
        logger.info("Max Hours: {}", entry.getMaxHours());
        logger.info("Hourly Rate: {}", entry.getHourlyRate());
        logger.info("Projects: {}", entry.getProjects());
        logger.info("Team: {}", entry.getTeam());

        // Convert DTO to Entity and save to database
        ClientEntry entity = convertToEntity(entry);
        entity.setId(null); // Let the database generate the ID
        
        // Ensure timestamps are set
        LocalDateTime now = LocalDateTime.now();
        entity.setCreatedAt(now);
        entity.setUpdatedAt(now);
        
        ClientEntry savedEntity = clientEntryRepository.save(entity);
        
        // Convert back to DTO for response
        ClientEntryDTO savedDTO = convertToDTO(savedEntity);
        
        logger.info("Client entry saved with ID: {} at {}", savedDTO.getId(), savedDTO.getCreatedAt());
        return ResponseEntity.ok(savedDTO);
    }

    @GetMapping
    public ResponseEntity<?> getAllClientEntries(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(required = false) Boolean paginated) {

        // Support both paginated and non-paginated (for backward compatibility)
        if (paginated != null && !paginated) {
            List<ClientEntry> entities = clientEntryRepository.findAll();
            List<ClientEntryDTO> dtos = entities.stream()
                    .map(this::convertToDTO)
                    .collect(Collectors.toList());

            logger.info("Fetching all client entries (non-paginated). Count: {}", dtos.size());
            return ResponseEntity.ok(dtos);
        }

        // Paginated response
        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());
        Page<ClientEntry> pageResult = clientEntryRepository.findAll(pageable);

        List<ClientEntryDTO> dtos = pageResult.getContent().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        Map<String, Object> response = new HashMap<>();
        response.put("content", dtos);
        response.put("currentPage", pageResult.getNumber());
        response.put("totalItems", pageResult.getTotalElements());
        response.put("totalPages", pageResult.getTotalPages());

        logger.info("Fetching client entries page {} of {}. Items: {}",
                    pageResult.getNumber(), pageResult.getTotalPages(), dtos.size());

        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ClientEntryDTO> updateClientEntry(@PathVariable Long id, @RequestBody ClientEntryDTO updatedEntry) {
        logger.info("Updating client entry with ID: {}", id);

        ClientEntry existingEntry = clientEntryRepository.findById(id)
            .orElseThrow(() -> new ResourceNotFoundException("Client", "id", id));

        ClientEntry entity = convertToEntity(updatedEntry);
        entity.setId(id);
        entity.setCreatedAt(existingEntry.getCreatedAt());
        entity.setUpdatedAt(LocalDateTime.now());

        ClientEntry savedEntity = clientEntryRepository.save(entity);
        ClientEntryDTO savedDTO = convertToDTO(savedEntity);

        logger.info("Client entry updated: {}", savedDTO.getClientName());
        return ResponseEntity.ok(savedDTO);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteClientEntry(@PathVariable Long id) {
        logger.info("Deleting client entry with ID: {}", id);

        if (!clientEntryRepository.existsById(id)) {
            throw new ResourceNotFoundException("Client", "id", id);
        }

        clientEntryRepository.deleteById(id);
        logger.info("Client entry deleted successfully");
        return ResponseEntity.ok(Map.of("message", "Client deleted successfully"));
    }
}