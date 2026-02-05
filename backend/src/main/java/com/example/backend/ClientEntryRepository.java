package com.example.backend;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ClientEntryRepository extends JpaRepository<ClientEntry, Long> {

    List<ClientEntry> findByUserEmail(String userEmail);

    Page<ClientEntry> findByUserEmail(String userEmail, Pageable pageable);

    Optional<ClientEntry> findByIdAndUserEmail(Long id, String userEmail);

    boolean existsByIdAndUserEmail(Long id, String userEmail);
}
