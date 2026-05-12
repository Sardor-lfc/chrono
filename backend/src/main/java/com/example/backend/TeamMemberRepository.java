package com.example.backend;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TeamMemberRepository extends JpaRepository<TeamMember, Long> {
    TeamMember findByEmail(String email);

    List<TeamMember> findByOwnerEmail(String ownerEmail);
    Page<TeamMember> findByOwnerEmail(String ownerEmail, Pageable pageable);
    Optional<TeamMember> findByIdAndOwnerEmail(Long id, String ownerEmail);
    boolean existsByIdAndOwnerEmail(Long id, String ownerEmail);
    long countByOwnerEmail(String ownerEmail);
}
