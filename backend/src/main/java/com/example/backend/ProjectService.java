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
public class ProjectService {

    private final ProjectEntryRepository repo;
    private final ProjectMapper mapper;

    public ProjectService(ProjectEntryRepository repo, ProjectMapper mapper) {
        this.repo = repo;
        this.mapper = mapper;
    }

    @CacheEvict(value = {"projects", "distinctClients"}, key = "#ownerEmail")
    public ProjectEntry create(ProjectDTO dto, String ownerEmail) {
        ProjectEntry e = mapper.newFromDto(dto);
        e.setId(null);
        e.assignOwner(ownerEmail);
        return repo.save(e);
    }

    @CacheEvict(value = {"projects", "distinctClients"}, key = "#ownerEmail")
    public ProjectEntry update(Long id, ProjectDTO dto, String ownerEmail) {
        ProjectEntry existing = repo.findByIdAndUserEmail(id, ownerEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", id));
        mapper.applyDto(existing, dto);
        return repo.save(existing);
    }

    @CacheEvict(value = {"projects", "distinctClients"}, key = "#ownerEmail")
    public void delete(Long id, String ownerEmail) {
        if (!repo.existsByIdAndUserEmail(id, ownerEmail)) {
            throw new ResourceNotFoundException("Project", "id", id);
        }
        repo.deleteById(id);
    }

    @Cacheable(value = "projects", key = "#ownerEmail")
    public List<ProjectDTO> listAll(String ownerEmail) {
        return repo.findByUserEmailWithFilters(ownerEmail, null, null).stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());
    }

    public List<ProjectEntry> listFiltered(String ownerEmail, String status, String client) {
        ProjectStatus parsed = parseStatusFilter(status);
        return repo.findByUserEmailWithFilters(ownerEmail, parsed, client);
    }

    public Page<ProjectEntry> listPaged(String ownerEmail, Pageable pageable) {
        return repo.findByUserEmail(ownerEmail, pageable);
    }

    @Cacheable(value = "distinctClients", key = "#ownerEmail")
    public List<String> listClients(String ownerEmail) {
        return repo.findDistinctClientsByUserEmail(ownerEmail);
    }

    private ProjectStatus parseStatusFilter(String value) {
        if (value == null || value.isBlank() || "all".equalsIgnoreCase(value)) return null;
        try {
            return ProjectStatus.fromWire(value);
        } catch (IllegalArgumentException err) {
            return null;
        }
    }
}
