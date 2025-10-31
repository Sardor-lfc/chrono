package com.example.backend;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/team-members")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class TeamMemberController {

    private static final Logger logger = LoggerFactory.getLogger(TeamMemberController.class);
    
    private final TeamMemberRepository teamMemberRepository;

    public TeamMemberController(TeamMemberRepository teamMemberRepository) {
        this.teamMemberRepository = teamMemberRepository;
    }

    // Helper method to convert Entity to DTO
    private TeamMemberDTO convertToDTO(TeamMember entity) {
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

    // Helper method to convert DTO to Entity
    private TeamMember convertToEntity(TeamMemberDTO dto) {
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
    public ResponseEntity<TeamMemberDTO> createTeamMember(@RequestBody TeamMemberDTO memberDTO) {
        logger.info("Received team member creation request:");
        logger.info("First Name: {}", memberDTO.getFirstName());
        logger.info("Email: {}", memberDTO.getEmail());
        logger.info("Team of Work: {}", memberDTO.getTeamOfWork());

        try {
            // Convert DTO to Entity
            TeamMember entity = convertToEntity(memberDTO);
            
            // Set default values
            entity.setId(null); // Let the database generate the ID
            entity.setDateAdded(LocalDateTime.now());
            entity.setStatus("active");
            entity.setCurrentTask("Getting started");
            entity.setHoursToday(0.0);
            entity.setWorkload(0);
            entity.setAvatar("/api/placeholder/32/32");
            
            // Save to database
            TeamMember savedEntity = teamMemberRepository.save(entity);
            
            // Convert back to DTO for response
            TeamMemberDTO savedDTO = convertToDTO(savedEntity);
            
            logger.info("Team member saved with ID: {}", savedDTO.getId());
            return ResponseEntity.ok(savedDTO);
            
        } catch (Exception e) {
            logger.error("Error saving team member: {}", e.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping
    public ResponseEntity<?> getAllTeamMembers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "50") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @RequestParam(required = false) Boolean paginated) {
        try {
            // Support non-paginated for backward compatibility
            if (paginated != null && !paginated) {
                List<TeamMember> entities = teamMemberRepository.findAll();
                List<TeamMemberDTO> dtos = entities.stream()
                        .map(this::convertToDTO)
                        .collect(Collectors.toList());

                logger.info("Fetching all team members (non-paginated). Count: {}", dtos.size());
                return ResponseEntity.ok(dtos);
            }

            // Paginated response
            Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());
            Page<TeamMember> pageResult = teamMemberRepository.findAll(pageable);

            List<TeamMemberDTO> dtos = pageResult.getContent().stream()
                    .map(this::convertToDTO)
                    .collect(Collectors.toList());

            Map<String, Object> response = new HashMap<>();
            response.put("content", dtos);
            response.put("currentPage", pageResult.getNumber());
            response.put("totalItems", pageResult.getTotalElements());
            response.put("totalPages", pageResult.getTotalPages());

            logger.info("Fetching team members page {} of {}. Items: {}",
                        pageResult.getNumber(), pageResult.getTotalPages(), dtos.size());

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            logger.error("Error fetching team members: {}", e.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<TeamMemberDTO> getTeamMemberById(@PathVariable Long id) {
        logger.info("Fetching team member with ID: {}", id);
        
        Optional<TeamMember> entity = teamMemberRepository.findById(id);
        
        if (entity.isPresent()) {
            TeamMemberDTO dto = convertToDTO(entity.get());
            return ResponseEntity.ok(dto);
        } else {
            logger.info("Team member not found with ID: {}", id);
            return ResponseEntity.notFound().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<TeamMemberDTO> updateTeamMember(@PathVariable Long id, @RequestBody TeamMemberDTO updatedMemberDTO) {
        logger.info("Updating team member with ID: {}", id);
        
        Optional<TeamMember> existingEntity = teamMemberRepository.findById(id);
        
        if (existingEntity.isPresent()) {
            TeamMember entity = convertToEntity(updatedMemberDTO);
            entity.setId(id); // Ensure the ID is set for update
            
            TeamMember savedEntity = teamMemberRepository.save(entity);
            TeamMemberDTO savedDTO = convertToDTO(savedEntity);
            
            logger.info("Team member updated: {}", savedDTO.getFirstName());
            return ResponseEntity.ok(savedDTO);
        } else {
            logger.info("Team member not found with ID: {}", id);
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTeamMember(@PathVariable Long id) {
        logger.info("Deleting team member with ID: {}", id);
        
        try {
            if (teamMemberRepository.existsById(id)) {
                teamMemberRepository.deleteById(id);
                logger.info("Team member deleted successfully");
                return ResponseEntity.ok("Team member deleted successfully");
            } else {
                logger.info("Team member not found with ID: {}", id);
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            logger.error("Error deleting team member: {}", e.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }
} 