package com.example.backend;

import com.example.backend.exception.ResourceNotFoundException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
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
@RequestMapping("/api/clients")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class ClientEntryController {

    private static final Logger logger = LoggerFactory.getLogger(ClientEntryController.class);
    private final ClientEntryRepository clientEntryRepository;

    public ClientEntryController(ClientEntryRepository clientEntryRepository) {
        this.clientEntryRepository = clientEntryRepository;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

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
        if (entity.getEntryDate() != null) {
            dto.setEntryDate(entity.getEntryDate().toString());
        }
        return dto;
    }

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
        String userEmail = getCurrentUserEmail();
        logger.info("Creating client for user: {}", userEmail);

        ClientEntry entity = convertToEntity(entry);
        entity.setId(null);
        entity.setUserEmail(userEmail);

        LocalDateTime now = LocalDateTime.now();
        entity.setCreatedAt(now);
        entity.setUpdatedAt(now);

        ClientEntry saved = clientEntryRepository.save(entity);
        logger.info("Client saved with ID: {}", saved.getId());
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @GetMapping
    public ResponseEntity<?> getAllClientEntries(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(required = false) Boolean paginated) {

        String userEmail = getCurrentUserEmail();

        if (paginated != null && !paginated) {
            List<ClientEntry> entities = clientEntryRepository.findByUserEmail(userEmail);
            List<ClientEntryDTO> dtos = entities.stream()
                    .map(this::convertToDTO)
                    .collect(Collectors.toList());
            return ResponseEntity.ok(dtos);
        }

        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());
        Page<ClientEntry> pageResult = clientEntryRepository.findByUserEmail(userEmail, pageable);

        List<ClientEntryDTO> dtos = pageResult.getContent().stream()
                .map(this::convertToDTO)
                .collect(Collectors.toList());

        Map<String, Object> response = new HashMap<>();
        response.put("content", dtos);
        response.put("currentPage", pageResult.getNumber());
        response.put("totalItems", pageResult.getTotalElements());
        response.put("totalPages", pageResult.getTotalPages());

        return ResponseEntity.ok(response);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ClientEntryDTO> updateClientEntry(@PathVariable Long id, @RequestBody ClientEntryDTO updatedEntry) {
        String userEmail = getCurrentUserEmail();

        ClientEntry existing = clientEntryRepository.findByIdAndUserEmail(id, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Client", "id", id));

        ClientEntry entity = convertToEntity(updatedEntry);
        entity.setId(id);
        entity.setUserEmail(userEmail);
        entity.setCreatedAt(existing.getCreatedAt());
        entity.setUpdatedAt(LocalDateTime.now());

        ClientEntry saved = clientEntryRepository.save(entity);
        return ResponseEntity.ok(convertToDTO(saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteClientEntry(@PathVariable Long id) {
        String userEmail = getCurrentUserEmail();

        if (!clientEntryRepository.existsByIdAndUserEmail(id, userEmail)) {
            throw new ResourceNotFoundException("Client", "id", id);
        }

        clientEntryRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Client deleted successfully"));
    }
}
