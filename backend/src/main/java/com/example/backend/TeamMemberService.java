package com.example.backend;

import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.wellness.WellnessService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class TeamMemberService {

    private final TeamMemberRepository repo;
    private final WellnessService wellness;

    public TeamMemberService(TeamMemberRepository repo, WellnessService wellness) {
        this.repo = repo;
        this.wellness = wellness;
    }

    public TeamMember create(TeamMember member, String owner) {
        member.setId(null);
        member.setOwnerEmail(owner);
        member.setDateAdded(LocalDateTime.now());
        member.setStatus("active");
        member.setCurrentTask("Getting started");
        member.setHoursToday(0.0);
        member.setWorkload(0);
        member.setAvatar("/api/placeholder/32/32");
        return repo.save(member);
    }

    public List<TeamMember> listFor(String owner) {
        return repo.findByOwnerEmail(owner);
    }

    public Page<TeamMember> listPaged(String owner, Pageable pageable) {
        return repo.findByOwnerEmail(owner, pageable);
    }

    public TeamMember get(Long id, String owner) {
        return repo.findByIdAndOwnerEmail(id, owner)
            .orElseThrow(() -> new ResourceNotFoundException("TeamMember", "id", id));
    }

    public boolean isOwnedBy(Long id, String owner) {
        return repo.existsByIdAndOwnerEmail(id, owner);
    }

    public TeamMember findByEmail(String email) {
        return repo.findByEmail(email);
    }

    public TeamMember update(Long id, TeamMember incoming, String owner) {
        TeamMember existing = get(id, owner);
        incoming.setId(existing.getId());
        incoming.setOwnerEmail(owner);
        incoming.setDateAdded(existing.getDateAdded());
        return repo.save(incoming);
    }

    public void delete(Long id, String owner) {
        if (!isOwnedBy(id, owner)) {
            throw new ResourceNotFoundException("TeamMember", "id", id);
        }
        wellness.deleteLogsForMember(owner, id);
        repo.deleteById(id);
    }
}
