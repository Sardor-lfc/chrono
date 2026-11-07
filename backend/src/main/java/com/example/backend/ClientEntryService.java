package com.example.backend;

import com.example.backend.exception.ResourceNotFoundException;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class ClientEntryService {

    private final ClientEntryRepository repo;

    public ClientEntryService(ClientEntryRepository repo) {
        this.repo = repo;
    }

    @Cacheable(value = "clients", key = "#userEmail")
    public List<ClientEntryDTO> listAll(String userEmail) {
        return repo.findByUserEmail(userEmail).stream()
                .map(this::toDto)
                .collect(Collectors.toList());
    }

    public Page<ClientEntry> listPaged(String userEmail, Pageable pageable) {
        return repo.findByUserEmail(userEmail, pageable);
    }

    public ClientEntry get(Long id, String userEmail) {
        return repo.findByIdAndUserEmail(id, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Client", "id", id));
    }

    @CacheEvict(value = "clients", key = "#entry.userEmail")
    public ClientEntry save(ClientEntry entry) {
        return repo.save(entry);
    }

    @CacheEvict(value = "clients", key = "#userEmail")
    public void delete(Long id, String userEmail) {
        if (!repo.existsByIdAndUserEmail(id, userEmail)) {
            throw new ResourceNotFoundException("Client", "id", id);
        }
        repo.deleteById(id);
    }

    public ClientEntryDTO toDto(ClientEntry entity) {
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
}
