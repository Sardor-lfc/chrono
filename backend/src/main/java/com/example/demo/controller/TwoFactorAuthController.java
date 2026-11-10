package com.example.demo.controller;

import com.example.demo.service.TwoFactorService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class TwoFactorAuthController {

    private static final Logger logger = LoggerFactory.getLogger(TwoFactorAuthController.class);

    private final TwoFactorService twoFactor;

    public TwoFactorAuthController(TwoFactorService twoFactor) {
        this.twoFactor = twoFactor;
    }

    @GetMapping("/2fa/status")
    public ResponseEntity<?> get2FAStatus(@AuthenticationPrincipal UserDetails userDetails) {
        TwoFactorService.Status status = twoFactor.status(userDetails.getUsername());
        return ResponseEntity.ok(Map.of(
            "twoFactorEnabled", status.enabled(),
            "hasSecret", status.hasSecret()
        ));
    }

    @PostMapping("/2fa/setup")
    public ResponseEntity<?> setup2FA(@AuthenticationPrincipal UserDetails userDetails) {
        TwoFactorService.Setup setup = twoFactor.startSetup(userDetails.getUsername());
        logger.info("2FA setup initiated for: {}", userDetails.getUsername());
        return ResponseEntity.ok(Map.of("secret", setup.secret(), "otpauthUrl", setup.otpauthUrl()));
    }

    @PostMapping("/2fa/verify")
    public ResponseEntity<?> verifyCode(@AuthenticationPrincipal UserDetails userDetails,
                                        @RequestBody Map<String, String> body) {
        twoFactor.enable(userDetails.getUsername(), body.get("code"));
        logger.info("2FA enabled for: {}", userDetails.getUsername());
        return ResponseEntity.ok(Map.of("message", "2FA enabled successfully"));
    }

    @PostMapping("/2fa/disable")
    public ResponseEntity<?> disable2FA(@AuthenticationPrincipal UserDetails userDetails) {
        twoFactor.disable(userDetails.getUsername());
        logger.info("2FA disabled for: {}", userDetails.getUsername());
        return ResponseEntity.ok(Map.of("message", "2FA disabled successfully"));
    }
}
