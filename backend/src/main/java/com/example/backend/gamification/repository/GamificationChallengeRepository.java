package com.example.backend.gamification.repository;

import com.example.backend.gamification.entity.GamificationChallenge;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GamificationChallengeRepository extends JpaRepository<GamificationChallenge, Long> {
    Optional<GamificationChallenge> findByCode(String code);

    List<GamificationChallenge> findByActiveTrue();
}

