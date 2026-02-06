package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SchedulePlanRepository extends JpaRepository<SchedulePlan, Long> {

    List<SchedulePlan> findByUserEmail(String userEmail);

    List<SchedulePlan> findByUserEmailOrderByCreatedAtDesc(String userEmail);

    Optional<SchedulePlan> findByIdAndUserEmail(Long id, String userEmail);

    boolean existsByIdAndUserEmail(Long id, String userEmail);
}
