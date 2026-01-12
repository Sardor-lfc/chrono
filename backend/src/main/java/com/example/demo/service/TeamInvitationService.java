package com.example.demo.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.demo.model.TeamInvitation;
import com.example.demo.repository.TeamInvitationRepository;
import com.example.demo.repository.UserRepository;
import com.example.backend.TeamMemberRepository;

import java.time.OffsetDateTime;
import java.util.*;

@Service
public class TeamInvitationService {

    @Autowired
    private TeamInvitationRepository invitationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private TeamMemberRepository teamMemberRepository;

    public List<TeamInvitation> getUserInvitations(Long userId) {
        List<TeamInvitation> invitations = invitationRepository.findByInvitedByUserId(userId);
        markExpiredInvitations(invitations);
        return invitations;
    }

    private void markExpiredInvitations(List<TeamInvitation> invitations) {
        OffsetDateTime now = OffsetDateTime.now();
        for (TeamInvitation inv : invitations) {
            if ("pending".equals(inv.getStatus()) && inv.getExpiryDate().isBefore(now)) {
                inv.setStatus("expired");
                invitationRepository.save(inv);
            }
        }
    }

    public Map<String, Object> invitationToMap(TeamInvitation inv) {
        Map<String, Object> map = new HashMap<>();
        map.put("id", "inv-" + String.format("%03d", inv.getId()));
        map.put("email", inv.getEmail());
        map.put("role", inv.getRole());
        map.put("status", inv.getStatus());
        map.put("sentDate", inv.getSentDate().toString());
        map.put("expiryDate", inv.getExpiryDate().toString());
        return map;
    }

    public boolean emailExists(String email) {
        return userRepository.findByEmail(email).isPresent();
    }

    public boolean hasPendingInvitation(String email) {
        List<TeamInvitation> existing = invitationRepository.findByEmail(email);
        return existing.stream().anyMatch(inv -> "pending".equals(inv.getStatus()));
    }

    public TeamInvitation createInvitation(Long userId, String email, String role) {
        TeamInvitation invitation = new TeamInvitation(userId, email, role);
        return invitationRepository.save(invitation);
    }

    public TeamInvitation getInvitationById(Long id) {
        return invitationRepository.findById(id).orElse(null);
    }

    public void deleteInvitation(TeamInvitation invitation) {
        invitationRepository.delete(invitation);
    }

    public long getTeamSize() {
        return teamMemberRepository.count();
    }

    public Long parseInvitationId(String id) {
        String numericId = id.replace("inv-", "");
        return Long.parseLong(numericId);
    }
}
