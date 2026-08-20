package com.example.backend;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.wellness.WellnessService;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/team-members")
public class TeamMemberController {

    private static final Logger logger = LoggerFactory.getLogger(TeamMemberController.class);

    private final TeamMemberRepository teamMemberRepository;
    private final WellnessService wellness;

    public TeamMemberController(TeamMemberRepository teamMemberRepository, WellnessService wellness) {
        this.teamMemberRepository = teamMemberRepository;
        this.wellness = wellness;
    }

    private String currentUser() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    private TeamMemberDTO toDTO(TeamMember entity) {
        TeamMemberDTO dto = new TeamMemberDTO();
        dto.setId(entity.getId());
        dto.setFirstName(entity.getFirstName());
        dto.setEmail(entity.getEmail());
        dto.setTeamOfWork(entity.getTeamOfWork());
        dto.setDateAdded(entity.getDateAdded());
        dto.setStatus(entity.getStatus());
        dto.setCurrentTask(entity.getCurrentTask());
        dto.setHoursToday(entity.getHoursToday());
        dto.setWorkload(entity.getWorkload());
        dto.setLastSeen(entity.getLastSeen());
        dto.setAvatar(entity.getAvatar());
        return dto;
    }

    private TeamMember toEntity(TeamMemberDTO dto) {
        TeamMember entity = new TeamMember();
        entity.setId(dto.getId());
        entity.setFirstName(dto.getFirstName());
        entity.setEmail(dto.getEmail());
        entity.setTeamOfWork(dto.getTeamOfWork());
        entity.setDateAdded(dto.getDateAdded());
        entity.setStatus(dto.getStatus());
        entity.setCurrentTask(dto.getCurrentTask());
        entity.setHoursToday(dto.getHoursToday());
        entity.setWorkload(dto.getWorkload());
        entity.setLastSeen(dto.getLastSeen());
        entity.setAvatar(dto.getAvatar());
        return entity;
    }

    @PostMapping
    public ResponseEntity<TeamMemberDTO> create(@RequestBody TeamMemberDTO dto) {
        String owner = currentUser();
        TeamMember entity = toEntity(dto);
        entity.setId(null);
        entity.setOwnerEmail(owner);
        entity.setDateAdded(LocalDateTime.now());
        entity.setStatus("active");
        entity.setCurrentTask("Getting started");
        entity.setHoursToday(0.0);
        entity.setWorkload(0);
        entity.setAvatar("/api/placeholder/32/32");

        TeamMember saved = teamMemberRepository.save(entity);
        logger.info("Team member {} created for {}", saved.getId(), owner);
        return ResponseEntity.ok(toDTO(saved));
    }

    @GetMapping
    public ResponseEntity<?> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(required = false) Boolean paginated) {

        String owner = currentUser();

        if (paginated != null && !paginated) {
            List<TeamMemberDTO> dtos = teamMemberRepository.findByOwnerEmail(owner).stream()
                    .map(this::toDTO).collect(Collectors.toList());
            return ResponseEntity.ok(dtos);
        }

        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());
        Page<TeamMember> result = teamMemberRepository.findByOwnerEmail(owner, pageable);

        List<TeamMemberDTO> dtos = result.getContent().stream()
                .map(this::toDTO).collect(Collectors.toList());

        Map<String, Object> response = new HashMap<>();
        response.put("content", dtos);
        response.put("currentPage", result.getNumber());
        response.put("totalItems", result.getTotalElements());
        response.put("totalPages", result.getTotalPages());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}")
    public ResponseEntity<TeamMemberDTO> getById(@PathVariable Long id) {
        TeamMember entity = teamMemberRepository.findByIdAndOwnerEmail(id, currentUser())
            .orElseThrow(() -> new ResourceNotFoundException("TeamMember", "id", id));
        return ResponseEntity.ok(toDTO(entity));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TeamMemberDTO> update(@PathVariable Long id, @RequestBody TeamMemberDTO dto) {
        String owner = currentUser();
        TeamMember existing = teamMemberRepository.findByIdAndOwnerEmail(id, owner)
            .orElseThrow(() -> new ResourceNotFoundException("TeamMember", "id", id));

        TeamMember entity = toEntity(dto);
        entity.setId(existing.getId());
        entity.setOwnerEmail(owner);
        entity.setDateAdded(existing.getDateAdded());

        return ResponseEntity.ok(toDTO(teamMemberRepository.save(entity)));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        String owner = currentUser();
        if (!teamMemberRepository.existsByIdAndOwnerEmail(id, owner)) {
            throw new ResourceNotFoundException("TeamMember", "id", id);
        }
        wellness.deleteLogsForMember(owner, id);
        teamMemberRepository.deleteById(id);
        return ResponseEntity.ok("Team member deleted");
    }
}
