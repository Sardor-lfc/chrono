package com.example.backend.gamification.repository;

import com.example.backend.gamification.entity.GamificationAchievement;
import com.example.backend.gamification.entity.UserAchievementProgress;
import com.example.demo.model.User;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserAchievementProgressRepository extends JpaRepository<UserAchievementProgress, Long> {
    Optional<UserAchievementProgress> findByUserAndAchievement(User user, GamificationAchievement achievement);

    List<UserAchievementProgress> findByUser(User user);

    void deleteByUser(User user);
}

