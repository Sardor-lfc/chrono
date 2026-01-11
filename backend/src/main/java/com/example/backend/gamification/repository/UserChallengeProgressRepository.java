package com.example.backend.gamification.repository;

import com.example.backend.gamification.entity.GamificationChallenge;
import com.example.backend.gamification.entity.UserChallengeProgress;
import com.example.demo.model.User;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface UserChallengeProgressRepository extends JpaRepository<UserChallengeProgress, Long> {
    Optional<UserChallengeProgress> findByUserAndChallenge(User user, GamificationChallenge challenge);

    List<UserChallengeProgress> findByUser(User user);

    long countByChallenge(GamificationChallenge challenge);

    void deleteByUser(User user);
}

