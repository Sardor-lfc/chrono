package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.JwtService;
import com.example.demo.service.TotpService;
import com.example.demo.service.SessionService;
import com.example.demo.service.SessionInfoFactory;
import com.example.demo.service.RateLimitService;
import com.example.demo.service.RateLimitService.RateLimitResult;
import com.example.demo.util.ClientIpResolver;
import com.example.demo.dto.SessionInfo;
import com.example.demo.dto.LoginDto;
import com.example.demo.dto.ChangePasswordDto;
import com.example.demo.dto.TwoFactorLoginDto;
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
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.ArrayList;
import jakarta.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/api")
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

    @Autowired
    private ClientIpResolver clientIpResolver;

    @PostMapping("/auth/login")
    public ResponseEntity<?> login(@RequestBody LoginDto dto, HttpServletRequest request) {
        String clientIp = clientIpResolver.resolve(request);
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
                // verify-2fa needs this to prove the password step happened
                return ResponseEntity.ok(Map.of(
                    "requiresTwoFactor", true,
                    "email", user.getEmail(),
                    "preAuthToken", jwtService.generatePreAuthToken(user.getEmail()),
                    "message", "2FA verification required"
                ));
            }

            // Generate token and create session
            SessionInfo sessionInfo = createSessionInfo(dto, request);
            String sessionId = sessionService.createOrUpdateSession(
                user.getId(),
                sessionInfo.getDevice(),
                sessionInfo.getBrowser(),
                sessionInfo.getIpAddress(),
                sessionInfo.getLocation()
            );
            String token = jwtService.generateToken(userDetails, sessionId);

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

        // otherwise the code alone would be enough to sign in
        if (!jwtService.isPreAuthTokenValid(dto.getPreAuthToken(), dto.getEmail())) {
            rateLimitService.recordFailedTwoFa(dto.getEmail());
            throw new UnauthorizedException("Your login session expired. Please sign in again.");
        }

        // same message as a bad code so this can't be used to find valid emails
        User user = userRepo.findByEmail(dto.getEmail())
            .orElseThrow(() -> new UnauthorizedException("Invalid 2FA code. Please try again."));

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
        SessionInfo sessionInfo = sessionInfoFactory.createFromRequest(request);
        String sessionId = sessionService.createOrUpdateSession(
            user.getId(),
            sessionInfo.getDevice(),
            sessionInfo.getBrowser(),
            sessionInfo.getIpAddress(),
            sessionInfo.getLocation()
        );
        String token = jwtService.generateToken(userDetails, sessionId);

        logger.info("2FA verification successful for: {}", user.getEmail());
        return ResponseEntity.ok(Map.of(
            "id", user.getId(),
            "email", user.getEmail(),
            "name", user.getName(),
            "accessToken", token,
            "sessionId", sessionId
        ));
    }

    @PostMapping("/auth/logout")
    public ResponseEntity<?> logout(HttpServletRequest request) {
        String sessionId = jwtService.extractSessionId(request.getHeader("Authorization").substring(7));
        if (sessionId != null) {
            String email = SecurityContextHolder.getContext().getAuthentication().getName();
            userRepo.findByEmail(email).ifPresent(user -> sessionService.revokeSession(sessionId, user.getId()));
        }
        return ResponseEntity.ok(Map.of("message", "Logged out"));
    }

    @PostMapping("/auth/change-password")
    public ResponseEntity<?> changePassword(@RequestBody ChangePasswordDto dto) {
        // endpoint is authenticated, no need to parse the header ourselves
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated()) {
            throw new UnauthorizedException("Invalid or expired token");
        }
        String userEmail = auth.getName();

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

        // use our own clock, the client could backdate this
        user.setPassword(passwordEncoder.encode(dto.getNewPassword()));
        user.setPasswordLastChanged(java.time.OffsetDateTime.now());
        userRepo.save(user);

        // anything signed in with the old password should be kicked out
        sessionService.revokeAllSessions(user.getId());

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

}
