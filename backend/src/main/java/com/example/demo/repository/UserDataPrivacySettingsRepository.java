package com.example.demo.repository;

import com.example.demo.model.UserDataPrivacySettings;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserDataPrivacySettingsRepository extends JpaRepository<UserDataPrivacySettings, Long> {

    Optional<UserDataPrivacySettings> findByUserId(Long userId);

    void deleteByUserId(Long userId);
}
