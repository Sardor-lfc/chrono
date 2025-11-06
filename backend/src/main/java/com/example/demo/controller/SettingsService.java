package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.example.demo.model.*;
import com.example.demo.repository.*;
import java.util.Optional;

/**
 * Service that handles common settings operations.
 * Reduces duplication by providing generic get/update methods.
 */
@Service
public class SettingsService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserNotificationSettingsRepository notificationSettingsRepository;

    @Autowired
    private UserBackupSettingsRepository backupSettingsRepository;

    @Autowired
    private UserDataPrivacySettingsRepository dataPrivacySettingsRepository;

    @Autowired
    private UserTeamSettingsRepository teamSettingsRepository;

    // Get user ID from email
    public Long getUserIdByEmail(String email) {
        Optional<User> userOpt = userRepository.findByEmail(email);
        return userOpt.map(User::getId).orElse(null);
    }

    // --- Notification Settings ---

    public UserNotificationSettings getOrCreateNotificationSettings(Long userId) {
        return notificationSettingsRepository.findByUserId(userId)
            .orElseGet(() -> {
                UserNotificationSettings settings = new UserNotificationSettings(userId);
                return notificationSettingsRepository.save(settings);
            });
    }

    public UserNotificationSettings saveNotificationSettings(UserNotificationSettings settings) {
        return notificationSettingsRepository.save(settings);
    }

    // --- Backup Settings ---

    public UserBackupSettings getOrCreateBackupSettings(Long userId) {
        return backupSettingsRepository.findByUserId(userId)
            .orElseGet(() -> {
                UserBackupSettings settings = new UserBackupSettings(userId);
                return backupSettingsRepository.save(settings);
            });
    }

    public UserBackupSettings saveBackupSettings(UserBackupSettings settings) {
        return backupSettingsRepository.save(settings);
    }

    // --- Data Privacy Settings ---

    public UserDataPrivacySettings getOrCreatePrivacySettings(Long userId) {
        return dataPrivacySettingsRepository.findByUserId(userId)
            .orElseGet(() -> {
                UserDataPrivacySettings settings = new UserDataPrivacySettings(userId);
                return dataPrivacySettingsRepository.save(settings);
            });
    }

    public UserDataPrivacySettings savePrivacySettings(UserDataPrivacySettings settings) {
        return dataPrivacySettingsRepository.save(settings);
    }

    // --- Team Settings ---

    public UserTeamSettings getOrCreateTeamSettings(Long userId) {
        return teamSettingsRepository.findByUserId(userId)
            .orElseGet(() -> {
                UserTeamSettings settings = new UserTeamSettings(userId);
                return teamSettingsRepository.save(settings);
            });
    }

    public UserTeamSettings saveTeamSettings(UserTeamSettings settings) {
        return teamSettingsRepository.save(settings);
    }
}
