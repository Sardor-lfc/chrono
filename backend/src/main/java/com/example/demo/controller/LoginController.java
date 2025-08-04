package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.JwtService;
import com.example.demo.service.TotpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.ArrayList;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class LoginController {
    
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

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody LoginDto dto) {
        try {
            User user = userRepo.findByEmail(dto.getEmail()).orElse(null);
            if (user == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not found");
            }
            
            Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(dto.getEmail(), dto.getPassword())
            );
            
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            
            boolean has2FA = user.isTwoFactorEnabled() != null && user.isTwoFactorEnabled();
            System.out.println("User " + user.getEmail() + " 2FA status: " + has2FA);
            
            if (has2FA) {
                System.out.println("Redirecting to 2FA verification for: " + user.getEmail());
                return ResponseEntity.ok(Map.of(
                    "requiresTwoFactor", true,
                    "email", user.getEmail(),
                    "message", "2FA verification required"
                ));
            }
            
            System.out.println("Direct login (no 2FA) for: " + user.getEmail());
            String token = jwtService.generateToken(userDetails);
            
            return ResponseEntity.ok(Map.of(
                "id", user.getId(),
                "email", user.getEmail(),
                "name", user.getName(),
                "accessToken", token,
                "requiresTwoFactor", false
            ));
            
        } catch (AuthenticationException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid email or password");
        }
    }

    @PostMapping("/auth/verify-2fa")
    public ResponseEntity<?> verifyTwoFactorLogin(@RequestBody TwoFactorLoginDto dto) {
        try {
            User user = userRepo.findByEmail(dto.getEmail()).orElse(null);
            if (user == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not found");
            }
            
            if (user.isTwoFactorEnabled() == null || !user.isTwoFactorEnabled()) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("2FA not enabled for this user");
            }
            
            if (totpService.verifyCode(user.getTotpSecret(), dto.getCode())) {
                UserDetails userDetails = new org.springframework.security.core.userdetails.User(
                    user.getEmail(), 
                    user.getPassword(), 
                    new ArrayList<>()
                );
                String token = jwtService.generateToken(userDetails);
                
                return ResponseEntity.ok(Map.of(
                    "id", user.getId(),
                    "email", user.getEmail(),
                    "name", user.getName(),
                    "accessToken", token
                ));
            } else {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid 2FA code");
            }
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("2FA verification failed");
        }
    }

    @PostMapping("/auth/change-password")
    public ResponseEntity<?> changePassword(@RequestBody ChangePasswordDto dto, 
                                         @RequestHeader("Authorization") String authHeader) {
        try {
            // Extract token from Authorization header
            String token = authHeader.substring(7); // Remove "Bearer " prefix
            
            // Validate token and get user email
            String userEmail = jwtService.extractUsername(token);
            if (userEmail == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid token");
            }
            
            // Find user by email
            User user = userRepo.findByEmail(userEmail).orElse(null);
            if (user == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User not found");
            }
            
            // Verify current password
            if (!passwordEncoder.matches(dto.getCurrentPassword(), user.getPassword())) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Current password is incorrect");
            }
            
            // Validate new password
            if (dto.getNewPassword() == null || dto.getNewPassword().length() < 8) {
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("New password must be at least 8 characters long");
            }
            
            // Update password
            user.setPassword(passwordEncoder.encode(dto.getNewPassword()));
            userRepo.save(user);
            
            return ResponseEntity.ok(Map.of("message", "Password updated successfully"));
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Failed to update password");
        }
    }

    // DTO class for login
    public static class LoginDto {
        private String email;
        private String password;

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
    }

    // DTO class for password change
    public static class ChangePasswordDto {
        private String currentPassword;
        private String newPassword;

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
