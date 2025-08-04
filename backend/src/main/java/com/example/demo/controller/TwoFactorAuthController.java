package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.TotpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class TwoFactorAuthController {
    
    @Autowired
    private TotpService totpService;
    
    @Autowired
    private UserRepository userRepository;
    
    @GetMapping("/2fa/status")
    public ResponseEntity<?> get2FAStatus(@AuthenticationPrincipal UserDetails userDetails) {
        try {
            User user = userRepository.findByEmail(userDetails.getUsername())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            return ResponseEntity.ok(Map.of(
                "twoFactorEnabled", user.isTwoFactorEnabled() != null ? user.isTwoFactorEnabled() : false,
                "hasSecret", user.getTotpSecret() != null && !user.getTotpSecret().isEmpty()
            ));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to check 2FA status"));
        }
    }

    @PostMapping("/2fa/setup")
    public ResponseEntity<?> setup2FA(@AuthenticationPrincipal UserDetails userDetails) throws Exception {
        // Find the User entity by email from UserDetails
        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        String secret = totpService.generateSecret();
        user.setTotpSecret(secret);
        userRepository.save(user);
        String otpauthUrl = totpService.getOtpAuthUrl(user.getEmail(), secret);
        return ResponseEntity.ok(Map.of("secret", secret, "otpauthUrl", otpauthUrl));
    }
    
    @PostMapping("/2fa/verify")
    public ResponseEntity<?> verifyCode(@AuthenticationPrincipal UserDetails userDetails, @RequestBody Map<String, String> body) throws Exception {
        // Find the User entity by email from UserDetails
        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        String code = body.get("code");
        
        if (totpService.verifyCode(user.getTotpSecret(), code)) {
            user.setTwoFactorEnabled(true);
            userRepository.save(user);
            return ResponseEntity.ok("2FA enabled");
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid code");
    }

    @PostMapping("/2fa/disable")
    public ResponseEntity<?> disable2FA(@AuthenticationPrincipal UserDetails userDetails) {
        try {
            User user = userRepository.findByEmail(userDetails.getUsername())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            System.out.println("Disabling 2FA for user: " + user.getEmail());
            user.setTwoFactorEnabled(false);
            user.setTotpSecret(null);
            userRepository.save(user);
            System.out.println("2FA disabled and saved to database for: " + user.getEmail());
            
            return ResponseEntity.ok(Map.of("message", "2FA disabled successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to disable 2FA"));
        }
    }
}
