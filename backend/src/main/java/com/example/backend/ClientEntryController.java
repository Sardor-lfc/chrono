package com.example.backend;

import com.example.demo.config.CurrentUser;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/api/clients")
public class ClientEntryController {

    private static final Logger logger = LoggerFactory.getLogger(ClientEntryController.class);
    private final ClientEntryService clientService;
    private final CurrentUser currentUser;

    public ClientEntryController(ClientEntryService clientService, CurrentUser currentUser) {
        this.clientService = clientService;
        this.currentUser = currentUser;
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
        String userEmail = currentUser.email();
        logger.info("Creating client for user: {}", userEmail);

        ClientEntry entity = convertToEntity(entry);
        entity.setId(null);
        entity.setUserEmail(userEmail);

        LocalDateTime now = LocalDateTime.now();
        entity.setCreatedAt(now);
        entity.setUpdatedAt(now);

        ClientEntry saved = clientService.save(entity);
        logger.info("Client saved with ID: {}", saved.getId());
        return ResponseEntity.ok(clientService.toDto(saved));
    }

    @GetMapping
    public ResponseEntity<?> getAllClientEntries(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(required = false) Boolean paginated) {

        String userEmail = currentUser.email();

        if (paginated != null && !paginated) {
            return ResponseEntity.ok(clientService.listAll(userEmail));
        }

        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());
        return ResponseEntity.ok(PageResponse.of(clientService.listPaged(userEmail, pageable), clientService::toDto));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ClientEntryDTO> updateClientEntry(@PathVariable Long id, @RequestBody ClientEntryDTO updatedEntry) {
        String userEmail = currentUser.email();

        ClientEntry existing = clientService.get(id, userEmail);

        ClientEntry entity = convertToEntity(updatedEntry);
        entity.setId(id);
        entity.setUserEmail(userEmail);
        entity.setCreatedAt(existing.getCreatedAt());
        entity.setUpdatedAt(LocalDateTime.now());

        ClientEntry saved = clientService.save(entity);
        return ResponseEntity.ok(clientService.toDto(saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteClientEntry(@PathVariable Long id) {
        clientService.delete(id, currentUser.email());
        return ResponseEntity.ok(Map.of("message", "Client deleted successfully"));
    }
}
