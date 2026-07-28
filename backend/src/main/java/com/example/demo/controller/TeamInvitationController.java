package com.example.demo.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import com.example.demo.model.TeamInvitation;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.TeamInvitationService;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/team")
public class TeamInvitationController {

    private static final Logger logger = LoggerFactory.getLogger(TeamInvitationController.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TeamInvitationService invitationService;

    private Long getCurrentUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        return userRepository.findByEmail(email).map(User::getId).orElse(null);
    }

    @GetMapping("/invitations")
    public ResponseEntity<?> getInvitations() {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }

            List<TeamInvitation> invitations = invitationService.getUserInvitations(userId);
            List<Map<String, Object>> result = invitations.stream()
                .map(invitationService::invitationToMap)
                .collect(Collectors.toList());

            return ResponseEntity.ok(result);
        } catch (Exception e) {
            logger.error("Error fetching invitations", e);
            return ResponseEntity.badRequest().body("Error fetching invitations");
        }
    }

    @PostMapping("/invitations")
    public ResponseEntity<?> createInvitation(@RequestBody Map<String, String> body) {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }

            String email = body.get("email");
            String role = body.getOrDefault("role", "member");

            if (email == null || email.isEmpty()) {
                return ResponseEntity.badRequest().body("Email is required");
            }

            if (invitationService.emailExists(email)) {
                return ResponseEntity.badRequest().body("User already exists");
            }

            if (invitationService.hasPendingInvitation(email)) {
                return ResponseEntity.badRequest().body("Invitation already pending for this email");
            }

            TeamInvitation invitation = invitationService.createInvitation(userId, email, role);
            return ResponseEntity.ok(invitationService.invitationToMap(invitation));
        } catch (Exception e) {
            logger.error("Error creating invitation", e);
            return ResponseEntity.badRequest().body("Error creating invitation");
        }
    }

    @DeleteMapping("/invitations/{id}")
    public ResponseEntity<?> cancelInvitation(@PathVariable String id) {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }

            Long invitationId = invitationService.parseInvitationId(id);
            TeamInvitation invitation = invitationService.getInvitationById(invitationId);

            if (invitation == null) {
                return ResponseEntity.notFound().build();
            }

            if (!invitation.getInvitedByUserId().equals(userId)) {
                return ResponseEntity.status(403).body("Not authorized to cancel this invitation");
            }

            invitationService.deleteInvitation(invitation);
            return ResponseEntity.ok(Map.of("message", "Invitation cancelled"));
        } catch (Exception e) {
            logger.error("Error cancelling invitation", e);
            return ResponseEntity.badRequest().body("Error cancelling invitation");
        }
    }

    @GetMapping("/size")
    public ResponseEntity<?> getTeamSize() {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }
            return ResponseEntity.ok(Map.of("teamSize", invitationService.getTeamSize()));
        } catch (Exception e) {
            logger.error("Error fetching team size", e);
            return ResponseEntity.badRequest().body("Error fetching team size");
        }
    }
}
