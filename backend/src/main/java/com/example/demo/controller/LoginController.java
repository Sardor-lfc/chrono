package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.JwtService;
import com.example.demo.service.TotpService;
import com.example.demo.service.SessionService;
import com.example.demo.service.SessionInfoFactory;
import com.example.demo.service.RateLimitService;
import com.example.demo.service.RateLimitService.RateLimitResult;
import com.example.demo.dto.SessionInfo;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.exception.UnauthorizedException;
import com.example.backend.exception.BadRequestException;
import com.example.backend.exception.RateLimitExceededException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.ArrayList;
import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class LoginController {

    private static final Logger logger = LoggerFactory.getLogger(LoginController.class);

    @Autowired
    private UserRepository userRepo;
    
    @Autowired
    private AuthenticationManager authenticationManager;
    
    @Autowired
    private JwtService jwtService;
    
    @Autowired
    private PasswordEncoder passwordEncoder;
    
    @Autowired
    private TotpService totpService;
    
    @Autowired
    private SessionService sessionService;

    @Autowired
    private SessionInfoFactory sessionInfoFactory;

    @Autowired
    private RateLimitService rateLimitService;

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody LoginDto dto, HttpServletRequest request) {
        String clientIp = getClientIp(request);
        logger.info("Login attempt for email: {} from IP: {}", dto.getEmail(), clientIp);

        // Check rate limit before processing
        RateLimitResult rateLimitResult = rateLimitService.checkLoginAttempt(clientIp, dto.getEmail());
        if (!rateLimitResult.isAllowed()) {
            throw new RateLimitExceededException(
                "Too many login attempts. Please try again later.",
                rateLimitResult.getRetryAfterSeconds(),
                "login"
            );
        }

        try {
            // Find user first
            User user = userRepo.findByEmail(dto.getEmail())
                .orElseThrow(() -> new UnauthorizedException("Invalid email or password"));

            // Authenticate with Spring Security (this will throw AuthenticationException if fails)
            Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(dto.getEmail(), dto.getPassword())
            );

            logger.info("Authentication successful for: {}", user.getEmail());
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();

            // Reset rate limit on successful login
            rateLimitService.resetLoginLimit(clientIp, dto.getEmail());

            // Check if 2FA is enabled
            boolean has2FA = user.isTwoFactorEnabled() != null && user.isTwoFactorEnabled();

            if (has2FA) {
                logger.info("2FA required for user: {}", user.getEmail());
                return ResponseEntity.ok(Map.of(
                    "requiresTwoFactor", true,
                    "email", user.getEmail(),
                    "message", "2FA verification required"
                ));
            }

            // Generate token and create session
            String token = jwtService.generateToken(userDetails);

            SessionInfo sessionInfo = createSessionInfo(dto, request);
            String sessionId = sessionService.createOrUpdateSession(
                user.getId(),
                sessionInfo.getDevice(),
                sessionInfo.getBrowser(),
                sessionInfo.getIpAddress(),
                sessionInfo.getLocation()
            );

            logger.info("Login successful for: {}", user.getEmail());
            return ResponseEntity.ok(Map.of(
                "id", user.getId(),
                "email", user.getEmail(),
                "name", user.getName(),
                "accessToken", token,
                "sessionId", sessionId,
                "requiresTwoFactor", false
            ));
        } catch (Exception e) {
            // Record failed attempt for rate limiting
            rateLimitService.recordFailedLogin(clientIp, dto.getEmail());
            throw e;
        }
    }

    @PostMapping("/auth/verify-2fa")
    public ResponseEntity<?> verifyTwoFactorLogin(@RequestBody TwoFactorLoginDto dto, HttpServletRequest request) {
        // Check rate limit for 2FA attempts
        RateLimitResult rateLimitResult = rateLimitService.checkTwoFaAttempt(dto.getEmail());
        if (!rateLimitResult.isAllowed()) {
            throw new RateLimitExceededException(
                "Too many 2FA attempts. Please try again later.",
                rateLimitResult.getRetryAfterSeconds(),
                "2fa"
            );
        }

        User user = userRepo.findByEmail(dto.getEmail())
            .orElseThrow(() -> new ResourceNotFoundException("User", "email", dto.getEmail()));

        if (user.isTwoFactorEnabled() == null || !user.isTwoFactorEnabled()) {
            throw new BadRequestException("2FA is not enabled for this account");
        }

        if (!totpService.verifyCode(user.getTotpSecret(), dto.getCode())) {
            rateLimitService.recordFailedTwoFa(dto.getEmail());
            throw new UnauthorizedException("Invalid 2FA code. Please try again.");
        }

        // Reset rate limit on successful 2FA
        rateLimitService.resetTwoFaLimit(dto.getEmail());

        UserDetails userDetails = new org.springframework.security.core.userdetails.User(
            user.getEmail(),
            user.getPassword(),
            new ArrayList<>()
        );
        String token = jwtService.generateToken(userDetails);

        logger.info("2FA verification successful for: {}", user.getEmail());
        return ResponseEntity.ok(Map.of(
            "id", user.getId(),
            "email", user.getEmail(),
            "name", user.getName(),
            "accessToken", token
        ));
    }

    @PostMapping("/auth/change-password")
    public ResponseEntity<?> changePassword(@RequestBody ChangePasswordDto dto,
                                         @RequestHeader("Authorization") String authHeader) {
        // Extract token from Authorization header
        String token = authHeader.substring(7); // Remove "Bearer " prefix

        // Validate token and get user email
        String userEmail = jwtService.extractUsername(token);
        if (userEmail == null) {
            throw new UnauthorizedException("Invalid or expired token");
        }

        // Find user by email
        User user = userRepo.findByEmail(userEmail)
            .orElseThrow(() -> new ResourceNotFoundException("User", "email", userEmail));

        // Verify current password
        if (!passwordEncoder.matches(dto.getCurrentPassword(), user.getPassword())) {
            throw new BadRequestException("currentPassword", "Current password is incorrect");
        }

        // Validate new password
        if (dto.getNewPassword() == null || dto.getNewPassword().length() < 8) {
            throw new BadRequestException("newPassword", "Password must be at least 8 characters long");
        }

        // Update password and timestamp
        user.setPassword(passwordEncoder.encode(dto.getNewPassword()));
        java.time.OffsetDateTime changedAt;
        try {
            changedAt = dto.getChangedAt() != null ? java.time.OffsetDateTime.parse(dto.getChangedAt()) : java.time.OffsetDateTime.now();
        } catch (Exception parseEx) {
            changedAt = java.time.OffsetDateTime.now();
        }
        user.setPasswordLastChanged(changedAt);
        userRepo.save(user);

        logger.info("Password changed successfully for: {}", userEmail);
        return ResponseEntity.ok(Map.of(
            "message", "Password updated successfully",
            "passwordLastChanged", user.getPasswordLastChanged().toString()
        ));
    }

    private SessionInfo createSessionInfo(LoginDto dto, HttpServletRequest request) {
        if (hasClientProvidedSessionInfo(dto)) {
            return sessionInfoFactory.createFromLoginData(
                dto.getDevice(), dto.getBrowser(), dto.getIpAddress(), dto.getLocation()
            );
        }
        return sessionInfoFactory.createFromRequest(request);
    }
    
    private boolean hasClientProvidedSessionInfo(LoginDto dto) {
        return dto.getDevice() != null || dto.getBrowser() != null ||
               dto.getIpAddress() != null || dto.getLocation() != null;
    }

    /**
     * Extract real client IP, handling proxies and load balancers.
     * Checks X-Forwarded-For and X-Real-IP headers first.
     */
    private String getClientIp(HttpServletRequest request) {
        String xForwardedFor = request.getHeader("X-Forwarded-For");
        if (xForwardedFor != null && !xForwardedFor.isEmpty()) {
            // X-Forwarded-For can contain multiple IPs, first one is the real client
            return xForwardedFor.split(",")[0].trim();
        }

        String xRealIp = request.getHeader("X-Real-IP");
        if (xRealIp != null && !xRealIp.isEmpty()) {
            return xRealIp.trim();
        }

        return request.getRemoteAddr();
    }

    // DTO class for login
    public static class LoginDto {
        private String email;
        private String password;
        private String device;
        private String browser;
        private String ipAddress;
        private String location;

        // Getters and setters
        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public String getPassword() {
            return password;
        }

        public void setPassword(String password) {
            this.password = password;
        }

        public String getDevice() {
            return device;
        }

        public void setDevice(String device) {
            this.device = device;
        }

        public String getBrowser() {
            return browser;
        }

        public void setBrowser(String browser) {
            this.browser = browser;
        }

        public String getIpAddress() {
            return ipAddress;
        }

        public void setIpAddress(String ipAddress) {
            this.ipAddress = ipAddress;
        }

        public String getLocation() {
            return location;
        }

        public void setLocation(String location) {
            this.location = location;
        }
    }

    // DTO class for password change
    public static class ChangePasswordDto {
        private String currentPassword;
        private String newPassword;
        private String changedAt; // ISO timestamp from client (optional)

        // Getters and setters
        public String getCurrentPassword() {
            return currentPassword;
        }

        public void setCurrentPassword(String currentPassword) {
            this.currentPassword = currentPassword;
        }

        public String getNewPassword() {
            return newPassword;
        }

        public void setNewPassword(String newPassword) {
            this.newPassword = newPassword;
        }

        public String getChangedAt() {
            return changedAt;
        }

        public void setChangedAt(String changedAt) {
            this.changedAt = changedAt;
        }
    }

    // DTO class for 2FA login verification
    public static class TwoFactorLoginDto {
        private String email;
        private String code;

        // Getters and setters
        public String getEmail() {
            return email;
        }

        public void setEmail(String email) {
            this.email = email;
        }

        public String getCode() {
            return code;
        }

        public void setCode(String code) {
            this.code = code;
        }
    }
}
