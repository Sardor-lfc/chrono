package com.example.backend;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.demo.config.CurrentUser;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/team-members")
public class TeamMemberController {

    private static final Logger logger = LoggerFactory.getLogger(TeamMemberController.class);

    private final TeamMemberService members;
    private final TeamMemberMapper mapper;
    private final CurrentUser currentUser;

    public TeamMemberController(TeamMemberService members, TeamMemberMapper mapper, CurrentUser currentUser) {
        this.members = members;
        this.mapper = mapper;
        this.currentUser = currentUser;
    }

    @PostMapping
    public ResponseEntity<TeamMemberDTO> create(@RequestBody TeamMemberDTO dto) {
        String owner = currentUser.email();
        TeamMember saved = members.create(mapper.toEntity(dto), owner);
        logger.info("Team member {} created for {}", saved.getId(), owner);
        return ResponseEntity.ok(mapper.toDto(saved));
    }

    @GetMapping
    public ResponseEntity<?> getAll(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(required = false) Boolean paginated) {

        String owner = currentUser.email();

        if (paginated != null && !paginated) {
            List<TeamMemberDTO> dtos = members.listFor(owner).stream()
                    .map(mapper::toDto).collect(Collectors.toList());
            return ResponseEntity.ok(dtos);
        }

        Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());
        return ResponseEntity.ok(PageResponse.of(members.listPaged(owner, pageable), mapper::toDto));
    }

    @GetMapping("/{id}")
    public ResponseEntity<TeamMemberDTO> getById(@PathVariable Long id) {
        return ResponseEntity.ok(mapper.toDto(members.get(id, currentUser.email())));
    }

    @PutMapping("/{id}")
    public ResponseEntity<TeamMemberDTO> update(@PathVariable Long id, @RequestBody TeamMemberDTO dto) {
        TeamMember saved = members.update(id, mapper.toEntity(dto), currentUser.email());
        return ResponseEntity.ok(mapper.toDto(saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        members.delete(id, currentUser.email());
        return ResponseEntity.ok("Team member deleted");
    }
}
