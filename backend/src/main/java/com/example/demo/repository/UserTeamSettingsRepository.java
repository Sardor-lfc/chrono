package com.example.demo.repository;

import com.example.demo.model.UserTeamSettings;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserTeamSettingsRepository extends JpaRepository<UserTeamSettings, Long> {

    Optional<UserTeamSettings> findByUserId(Long userId);

    void deleteByUserId(Long userId);
}
