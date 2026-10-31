package com.example.demo.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.UserCache;
import com.example.demo.service.UserDataCleanupService;
import java.time.LocalDate;
import java.util.Optional;

@RestController
@RequestMapping("/api")
public class ProfileController {

    private static final Logger logger = LoggerFactory.getLogger(ProfileController.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private UserDataCleanupService userDataCleanupService;

    @Autowired
    private UserCache userCache;

    @GetMapping("/profile")
    public ResponseEntity<?> getProfile() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            
            Optional<User> userOpt = userRepository.findByEmail(email);
            if (userOpt.isPresent()) {
                User user = userOpt.get();
                ProfileResponseDto profile = new ProfileResponseDto();
                profile.setId(user.getId().toString());
                profile.setName(user.getName());
                profile.setEmail(user.getEmail());
                profile.setPhotoId(user.getPhotoId());
                profile.setJobTitle(user.getJobTitle());
                profile.setJoinedDate(user.getJoinedDate());
                profile.setCompany(user.getCompany());
                profile.setPhoneNumber(user.getPhoneNumber());
                profile.setTimezone(user.getTimezone());
                profile.setBio(user.getBio());
                // include passwordLastChanged as ISO string if present
                if (user.getPasswordLastChanged() != null) {
                    profile.setPasswordLastChanged(user.getPasswordLastChanged().toString());
                }
                
                return ResponseEntity.ok(profile);
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            logger.error("Error fetching profile", e);
            return ResponseEntity.badRequest().body("Error fetching profile");
        }
    }

    @PutMapping("/profile")
    public ResponseEntity<?> updateProfile(@RequestBody ProfileUpdateDto dto) {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();
            
            Optional<User> userOpt = userRepository.findByEmail(email);
            if (userOpt.isPresent()) {
                User user = userOpt.get();
                
                if (dto.getName() != null) user.setName(dto.getName());
                if (dto.getPhotoId() != null) user.setPhotoId(dto.getPhotoId());
                if (dto.getJobTitle() != null) user.setJobTitle(dto.getJobTitle());
                if (dto.getJoinedDate() != null) user.setJoinedDate(dto.getJoinedDate());
                if (dto.getCompany() != null) user.setCompany(dto.getCompany());
                if (dto.getPhoneNumber() != null) user.setPhoneNumber(dto.getPhoneNumber());
                if (dto.getTimezone() != null) user.setTimezone(dto.getTimezone());
                if (dto.getBio() != null) user.setBio(dto.getBio());
                
                userRepository.save(user);
                return ResponseEntity.ok("Profile updated successfully");
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            logger.error("Error updating profile", e);
            return ResponseEntity.badRequest().body("Error updating profile");
        }
    }

    @DeleteMapping("/profile")
    public ResponseEntity<?> deleteAccount() {
        try {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            String email = authentication.getName();

            Optional<User> userOpt = userRepository.findByEmail(email);
            if (userOpt.isPresent()) {
                User user = userOpt.get();
                userDataCleanupService.deleteAllUserData(user);
                userCache.evict(email);
                return ResponseEntity.ok("Account deleted successfully");
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            logger.error("Error deleting account", e);
            return ResponseEntity.badRequest().body("Error deleting account");
        }
    }

    // DTO for profile response
    public static class ProfileResponseDto {
        private String id;
        private String name;
        private String email;
        private String photoId;
        private String jobTitle;
        private LocalDate joinedDate;
        private String company;
        private String phoneNumber;
        private String timezone;
        private String bio;
        private String passwordLastChanged;

        // Getters and setters
        public String getId() { return id; }
        public void setId(String id) { this.id = id; }
        
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        
        public String getPhotoId() { return photoId; }
        public void setPhotoId(String photoId) { this.photoId = photoId; }
        
        public String getJobTitle() { return jobTitle; }
        public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }
        
        public LocalDate getJoinedDate() { return joinedDate; }
        public void setJoinedDate(LocalDate joinedDate) { this.joinedDate = joinedDate; }
        
        public String getCompany() { return company; }
        public void setCompany(String company) { this.company = company; }
        
        public String getPhoneNumber() { return phoneNumber; }
        public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
        
        public String getTimezone() { return timezone; }
        public void setTimezone(String timezone) { this.timezone = timezone; }
        
        public String getBio() { return bio; }
        public void setBio(String bio) { this.bio = bio; }

        public String getPasswordLastChanged() { return passwordLastChanged; }
        public void setPasswordLastChanged(String passwordLastChanged) { this.passwordLastChanged = passwordLastChanged; }
    }

    // DTO for profile updates
    public static class ProfileUpdateDto {
        private String name;
        private String photoId;
        private String jobTitle;
        private LocalDate joinedDate;
        private String company;
        private String phoneNumber;
        private String timezone;
        private String bio;

        // Getters and setters
        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        
        public String getPhotoId() { return photoId; }
        public void setPhotoId(String photoId) { this.photoId = photoId; }
        
        public String getJobTitle() { return jobTitle; }
        public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }
        
        public LocalDate getJoinedDate() { return joinedDate; }
        public void setJoinedDate(LocalDate joinedDate) { this.joinedDate = joinedDate; }
        
        public String getCompany() { return company; }
        public void setCompany(String company) { this.company = company; }
        
        public String getPhoneNumber() { return phoneNumber; }
        public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
        
        public String getTimezone() { return timezone; }
        public void setTimezone(String timezone) { this.timezone = timezone; }
        
        public String getBio() { return bio; }
        public void setBio(String bio) { this.bio = bio; }
    }
} 