package com.example.demo.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.example.demo.config.CurrentUser;
import com.example.demo.dto.ProfileUpdateDto;
import com.example.demo.service.ProfileService;

@RestController
@RequestMapping("/api")
public class ProfileController {

    private static final Logger logger = LoggerFactory.getLogger(ProfileController.class);

    private final ProfileService profiles;
    private final CurrentUser currentUser;

    public ProfileController(ProfileService profiles, CurrentUser currentUser) {
        this.profiles = profiles;
        this.currentUser = currentUser;
    }

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile() {
        try {
            return profiles.get(currentUser.email())
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
        } catch (Exception err) {
            logger.error("Error fetching profile", err);
            return ResponseEntity.badRequest().body("Error fetching profile");
        }
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody ProfileUpdateDto dto) {
        try {
            return profiles.update(currentUser.email(), dto)
                ? ResponseEntity.ok("Profile updated successfully")
                : ResponseEntity.notFound().build();
        } catch (Exception err) {
            logger.error("Error updating profile", err);
            return ResponseEntity.badRequest().body("Error updating profile");
        }
    }

    @DeleteMapping("/profile")
    public ResponseEntity<?> deleteAccount() {
        try {
            return profiles.deleteAccount(currentUser.email())
                ? ResponseEntity.ok("Account deleted successfully")
                : ResponseEntity.notFound().build();
        } catch (Exception err) {
            logger.error("Error deleting account", err);
            return ResponseEntity.badRequest().body("Error deleting account");
        }
    }
}
