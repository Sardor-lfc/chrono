package com.example.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import java.time.LocalDate;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class RegisterController {
    
    @Autowired
    private UserRepository userRepo;
    
    @Autowired
    private PasswordEncoder passwordEncoder;

    @PostMapping("/auth/register")
    public ResponseEntity<?> register(@RequestBody RegisterDto dto) {
        if (userRepo.existsByEmail(dto.getEmail())) {
            return ResponseEntity.badRequest().body("Email already in use");
        }

        User user = new User();
        user.setEmail(dto.getEmail());
        user.setName(dto.getName());
        // Hash password with BCrypt
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        
        // Set new fields
        user.setPhotoId(dto.getPhotoId());
        user.setJobTitle(dto.getJobTitle());
        user.setJoinedDate(dto.getJoinedDate() != null ? dto.getJoinedDate() : LocalDate.now());
        user.setCompany(dto.getCompany());
        user.setPhoneNumber(dto.getPhoneNumber());
        user.setTimezone(dto.getTimezone() != null ? dto.getTimezone() : "America/New_York");
        user.setBio(dto.getBio());
        
        userRepo.save(user);

        return ResponseEntity.ok("User registered successfully");
    }

    // DTO class for registration
    public static class RegisterDto {
        private String email;
        private String name;
        private String password;
        private String photoId;
        private String jobTitle;
        private LocalDate joinedDate;
        private String company;
        private String phoneNumber;
        private String timezone;
        private String bio;

        // Getters and setters
        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public String getPassword() {
            return password;
        }

        public void setPassword(String password) {
            this.password = password;
        }

        public String getPhotoId() {
            return photoId;
        }

        public void setPhotoId(String photoId) {
            this.photoId = photoId;
        }

        public String getJobTitle() {
            return jobTitle;
        }

        public void setJobTitle(String jobTitle) {
            this.jobTitle = jobTitle;
        }

        public LocalDate getJoinedDate() {
            return joinedDate;
        }

        public void setJoinedDate(LocalDate joinedDate) {
            this.joinedDate = joinedDate;
        }

        public String getCompany() {
            return company;
        }

        public void setCompany(String company) {
            this.company = company;
        }

        public String getPhoneNumber() {
            return phoneNumber;
        }

        public void setPhoneNumber(String phoneNumber) {
            this.phoneNumber = phoneNumber;
        }

        public String getTimezone() {
            return timezone;
        }

        public void setTimezone(String timezone) {
            this.timezone = timezone;
        }

        public String getBio() {
            return bio;
        }

        public void setBio(String bio) {
            this.bio = bio;
        }
    }
}
