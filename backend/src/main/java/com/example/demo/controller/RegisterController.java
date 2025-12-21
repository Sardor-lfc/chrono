package com.example.demo.controller;

import com.example.backend.exception.ConflictException;
import com.example.backend.exception.ValidationException;
import com.example.backend.exception.RateLimitExceededException;
import com.example.demo.service.RateLimitService;
import com.example.demo.service.RateLimitService.RateLimitResult;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;

import java.time.LocalDate;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class RegisterController {

    private static final Logger logger = LoggerFactory.getLogger(RegisterController.class);

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private RateLimitService rateLimitService;

    @PostMapping("/auth/register")
    public ResponseEntity<?> register(@RequestBody RegisterDto dto, HttpServletRequest request) {
        String clientIp = getClientIp(request);

        // Check rate limit before processing
        RateLimitResult rateLimitResult = rateLimitService.checkRegistrationAttempt(clientIp);
        if (!rateLimitResult.isAllowed()) {
            throw new RateLimitExceededException(
                "Too many registration attempts. Please try again later.",
                rateLimitResult.getRetryAfterSeconds(),
                "registration"
            );
        }
        // Validate required fields
        if (dto.getEmail() == null || dto.getEmail().isBlank()) {
            throw new ValidationException("email", "Email is required");
        }
        if (dto.getPassword() == null || dto.getPassword().length() < 8) {
            throw new ValidationException("password", "Password must be at least 8 characters");
        }
        if (dto.getName() == null || dto.getName().isBlank()) {
            throw new ValidationException("name", "Name is required");
        }

        // Check for duplicate email
        if (userRepo.existsByEmail(dto.getEmail())) {
            throw new ConflictException("email", "An account with this email already exists");
        }

        User user = new User();
        user.setEmail(dto.getEmail());
        user.setName(dto.getName());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));

        // Set optional fields
        user.setPhotoId(dto.getPhotoId());
        user.setJobTitle(dto.getJobTitle());
        user.setJoinedDate(dto.getJoinedDate() != null ? dto.getJoinedDate() : LocalDate.now());
        user.setCompany(dto.getCompany());
        user.setPhoneNumber(dto.getPhoneNumber());
        user.setTimezone(dto.getTimezone() != null ? dto.getTimezone() : "America/New_York");
        user.setBio(dto.getBio());

        userRepo.save(user);

        logger.info("New user registered: {} from IP: {}", dto.getEmail(), clientIp);
        return ResponseEntity.ok(Map.of(
            "message", "User registered successfully",
            "email", user.getEmail()
        ));
    }

    /**
     * Extract real client IP, handling proxies and load balancers.
     */
    private String getClientIp(HttpServletRequest request) {
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
            return xForwardedFor.split(",")[0].trim();
        }

        String xRealIp = request.getHeader("X-Real-IP");
        if (xRealIp != null && !xRealIp.isEmpty()) {
            return xRealIp.trim();
        }

        return request.getRemoteAddr();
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
