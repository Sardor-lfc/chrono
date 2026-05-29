package com.example.backend;

import com.example.backend.exception.ResourceNotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProjectService {

    private final ProjectEntryRepository repo;
    private final ProjectMapper mapper;

    public ProjectService(ProjectEntryRepository repo, ProjectMapper mapper) {
        this.repo = repo;
        this.mapper = mapper;
    }

    public ProjectEntry create(ProjectDTO dto, String ownerEmail) {
        ProjectEntry e = mapper.newFromDto(dto);
        e.setId(null);
        e.assignOwner(ownerEmail);
        return repo.save(e);
    }

    public ProjectEntry update(Long id, ProjectDTO dto, String ownerEmail) {
        ProjectEntry existing = repo.findByIdAndUserEmail(id, ownerEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Project", "id", id));
        mapper.applyDto(existing, dto);
        return repo.save(existing);
    }

    public void delete(Long id, String ownerEmail) {
        if (!repo.existsByIdAndUserEmail(id, ownerEmail)) {
            throw new ResourceNotFoundException("Project", "id", id);
        }
        repo.deleteById(id);
    }

    public List<ProjectEntry> listFiltered(String ownerEmail, String status, String client) {
        ProjectStatus parsed = parseStatusFilter(status);
        return repo.findByUserEmailWithFilters(ownerEmail, parsed, client);
    }

    public Page<ProjectEntry> listPaged(String ownerEmail, Pageable pageable) {
        return repo.findByUserEmail(ownerEmail, pageable);
    }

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
