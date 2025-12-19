package com.example.demo.controller;

import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.exception.UnauthorizedException;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.TotpService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class TwoFactorAuthController {

    private static final Logger logger = LoggerFactory.getLogger(TwoFactorAuthController.class);

    @Autowired
    private TotpService totpService;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/2fa/status")
    public ResponseEntity<?> get2FAStatus(@AuthenticationPrincipal UserDetails userDetails) {
        User user = findUserByEmail(userDetails.getUsername());

        return ResponseEntity.ok(Map.of(
            "twoFactorEnabled", user.isTwoFactorEnabled() != null ? user.isTwoFactorEnabled() : false,
            "hasSecret", user.getTotpSecret() != null && !user.getTotpSecret().isEmpty()
        ));
    }

    @PostMapping("/2fa/setup")
    public ResponseEntity<?> setup2FA(@AuthenticationPrincipal UserDetails userDetails) {
        User user = findUserByEmail(userDetails.getUsername());

        String secret = totpService.generateSecret();
        user.setTotpSecret(secret);
        userRepository.save(user);

        String otpauthUrl = totpService.getOtpAuthUrl(user.getEmail(), secret);
        logger.info("2FA setup initiated for: {}", user.getEmail());

        return ResponseEntity.ok(Map.of("secret", secret, "otpauthUrl", otpauthUrl));
    }

    @PostMapping("/2fa/verify")
    public ResponseEntity<?> verifyCode(@AuthenticationPrincipal UserDetails userDetails,
                                        @RequestBody Map<String, String> body) {
        User user = findUserByEmail(userDetails.getUsername());
        String code = body.get("code");

        if (!totpService.verifyCode(user.getTotpSecret(), code)) {
            throw new UnauthorizedException("Invalid verification code. Please try again.");
        }

        user.setTwoFactorEnabled(true);
        userRepository.save(user);

        logger.info("2FA enabled for: {}", user.getEmail());
        return ResponseEntity.ok(Map.of("message", "2FA enabled successfully"));
    }

    @PostMapping("/2fa/disable")
    public ResponseEntity<?> disable2FA(@AuthenticationPrincipal UserDetails userDetails) {
        User user = findUserByEmail(userDetails.getUsername());

        user.setTwoFactorEnabled(false);
        user.setTotpSecret(null);
        userRepository.save(user);

        logger.info("2FA disabled for: {}", user.getEmail());
        return ResponseEntity.ok(Map.of("message", "2FA disabled successfully"));
    }

    private User findUserByEmail(String email) {
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));
    }
}
