package com.example.backend.copilot;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CopilotConversationRepository extends JpaRepository<CopilotConversation, Long> {

    List<CopilotConversation> findByUserEmailOrderByUpdatedAtDesc(String userEmail);

    Optional<CopilotConversation> findByIdAndUserEmail(Long id, String userEmail);
}
