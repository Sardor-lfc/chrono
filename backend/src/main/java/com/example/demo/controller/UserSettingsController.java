package com.example.demo.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import com.example.demo.model.*;
import java.util.Map;

/**
 * REST controller for managing user settings.
 * Handles notification, backup, privacy, and team settings.
 */
@RestController
@RequestMapping("/api/settings")
public class UserSettingsController {

    private static final Logger logger = LoggerFactory.getLogger(UserSettingsController.class);

    @Autowired
    private SettingsService settingsService;

    // Get current user ID from security context
    private Long getCurrentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        return settingsService.getUserIdByEmail(email);
    }

    // Check if user is authenticated
    private ResponseEntity<?> checkAuth(Long userId) {
        if (userId == null) {
            return ResponseEntity.status(401).body("User not authenticated");
        }
        return null;
    }

    // --- Notification Settings Endpoints ---

    @GetMapping("/notifications")
    public ResponseEntity<?> getNotificationSettings() {
        try {
            Long userId = getCurrentUserId();
            ResponseEntity<?> authCheck = checkAuth(userId);
            if (authCheck != null) return authCheck;

            UserNotificationSettings settings = settingsService.getOrCreateNotificationSettings(userId);
            return ResponseEntity.ok(SettingsMapper.toDto(settings));
        } catch (Exception e) {
            logger.error("Error fetching notification settings", e);
            return ResponseEntity.badRequest().body("Error fetching notification settings");
        }
    }

    @PutMapping("/notifications")
    public ResponseEntity<?> updateNotificationSettings(@RequestBody NotificationSettingsDto dto) {
        try {
            Long userId = getCurrentUserId();
            ResponseEntity<?> authCheck = checkAuth(userId);
            if (authCheck != null) return authCheck;

            UserNotificationSettings settings = settingsService.getOrCreateNotificationSettings(userId);
            SettingsMapper.updateFromDto(settings, dto);
            settingsService.saveNotificationSettings(settings);

            return ResponseEntity.ok(Map.of("message", "Notification settings updated successfully"));
        } catch (Exception e) {
            logger.error("Error updating notification settings", e);
            return ResponseEntity.badRequest().body("Error updating notification settings");
        }
    }

    // --- Backup Settings Endpoints ---

    @GetMapping("/backup")
    public ResponseEntity<?> getBackupSettings() {
        try {
            Long userId = getCurrentUserId();
            ResponseEntity<?> authCheck = checkAuth(userId);
            if (authCheck != null) return authCheck;

            UserBackupSettings settings = settingsService.getOrCreateBackupSettings(userId);
            return ResponseEntity.ok(SettingsMapper.toDto(settings));
        } catch (Exception e) {
            logger.error("Error fetching backup settings", e);
            return ResponseEntity.badRequest().body("Error fetching backup settings");
        }
    }

    @PutMapping("/backup")
    public ResponseEntity<?> updateBackupSettings(@RequestBody BackupSettingsDto dto) {
        try {
            Long userId = getCurrentUserId();
            ResponseEntity<?> authCheck = checkAuth(userId);
            if (authCheck != null) return authCheck;

            UserBackupSettings settings = settingsService.getOrCreateBackupSettings(userId);
            SettingsMapper.updateFromDto(settings, dto);
            settingsService.saveBackupSettings(settings);

            return ResponseEntity.ok(Map.of("message", "Backup settings updated successfully"));
        } catch (Exception e) {
            logger.error("Error updating backup settings", e);
            return ResponseEntity.badRequest().body("Error updating backup settings");
        }
    }

    // --- Data Privacy Settings Endpoints ---

    @GetMapping("/privacy")
    public ResponseEntity<?> getDataPrivacySettings() {
        try {
            Long userId = getCurrentUserId();
            ResponseEntity<?> authCheck = checkAuth(userId);
            if (authCheck != null) return authCheck;

            UserDataPrivacySettings settings = settingsService.getOrCreatePrivacySettings(userId);
            return ResponseEntity.ok(SettingsMapper.toDto(settings));
        } catch (Exception e) {
            logger.error("Error fetching privacy settings", e);
            return ResponseEntity.badRequest().body("Error fetching privacy settings");
        }
    }

    @PutMapping("/privacy")
    public ResponseEntity<?> updateDataPrivacySettings(@RequestBody DataPrivacySettingsDto dto) {
        try {
            Long userId = getCurrentUserId();
            ResponseEntity<?> authCheck = checkAuth(userId);
            if (authCheck != null) return authCheck;

            UserDataPrivacySettings settings = settingsService.getOrCreatePrivacySettings(userId);
            SettingsMapper.updateFromDto(settings, dto);
            settingsService.savePrivacySettings(settings);

            return ResponseEntity.ok(Map.of("message", "Privacy settings updated successfully"));
        } catch (Exception e) {
            logger.error("Error updating privacy settings", e);
            return ResponseEntity.badRequest().body("Error updating privacy settings");
        }
    }

    // --- Team Settings Endpoints ---

    @GetMapping("/team")
    public ResponseEntity<?> getTeamSettings() {
        try {
            Long userId = getCurrentUserId();
            ResponseEntity<?> authCheck = checkAuth(userId);
            if (authCheck != null) return authCheck;

            UserTeamSettings settings = settingsService.getOrCreateTeamSettings(userId);
            return ResponseEntity.ok(SettingsMapper.toDto(settings));
        } catch (Exception e) {
            logger.error("Error fetching team settings", e);
            return ResponseEntity.badRequest().body("Error fetching team settings");
        }
    }

    @PutMapping("/team")
    public ResponseEntity<?> updateTeamSettings(@RequestBody TeamSettingsDto dto) {
        try {
            Long userId = getCurrentUserId();
            ResponseEntity<?> authCheck = checkAuth(userId);
            if (authCheck != null) return authCheck;

            UserTeamSettings settings = settingsService.getOrCreateTeamSettings(userId);
            SettingsMapper.updateFromDto(settings, dto);
            settingsService.saveTeamSettings(settings);

            return ResponseEntity.ok(Map.of("message", "Team settings updated successfully"));
        } catch (Exception e) {
            logger.error("Error updating team settings", e);
            return ResponseEntity.badRequest().body("Error updating team settings");
        }
    }
}
