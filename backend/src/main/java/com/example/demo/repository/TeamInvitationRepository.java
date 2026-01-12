package com.example.demo.repository;

import com.example.demo.model.TeamInvitation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface TeamInvitationRepository extends JpaRepository<TeamInvitation, Long> {
    List<TeamInvitation> findByInvitedByUserId(Long userId);
    List<TeamInvitation> findByEmail(String email);
    List<TeamInvitation> findByInvitedByUserIdAndStatus(Long userId, String status);
}
