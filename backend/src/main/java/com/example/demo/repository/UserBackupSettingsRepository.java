package com.example.demo.repository;

import com.example.demo.model.UserBackupSettings;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserBackupSettingsRepository extends JpaRepository<UserBackupSettings, Long> {

    Optional<UserBackupSettings> findByUserId(Long userId);

    void deleteByUserId(Long userId);
}
