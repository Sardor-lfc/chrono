package com.example.backend.gamification.repository;

import com.example.backend.gamification.entity.GamificationAchievement;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface GamificationAchievementRepository extends JpaRepository<GamificationAchievement, Long> {
    Optional<GamificationAchievement> findByCode(String code);
}

