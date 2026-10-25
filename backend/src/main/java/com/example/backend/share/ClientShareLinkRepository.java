package com.example.backend.share;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ClientShareLinkRepository extends JpaRepository<ClientShareLink, Long> {

    Optional<ClientShareLink> findByTokenAndRevokedFalse(String token);

    Optional<ClientShareLink> findFirstByUserEmailAndClientNameIgnoreCaseAndRevokedFalse(String userEmail, String clientName);

    List<ClientShareLink> findByUserEmailAndRevokedFalseOrderByCreatedAtDesc(String userEmail);

    Optional<ClientShareLink> findByIdAndUserEmail(Long id, String userEmail);
}
