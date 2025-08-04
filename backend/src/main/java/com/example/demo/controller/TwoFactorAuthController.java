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
        System.out.println("Received code: " + code);
        System.out.println("User secret: " + user.getTotpSecret());
        
        boolean isValid = totpService.verifyCode(user.getTotpSecret(), code);
        System.out.println("Code validation result: " + isValid);
        
        if (isValid) {
            user.setTwoFactorEnabled(true);
            userRepository.save(user);
            return ResponseEntity.ok("2FA enabled");
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid code");
    }
}
