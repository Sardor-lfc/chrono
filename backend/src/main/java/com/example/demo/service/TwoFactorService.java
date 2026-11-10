package com.example.demo.service;

import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.exception.UnauthorizedException;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class TwoFactorService {

    public record Status(boolean enabled, boolean hasSecret) {}
    public record Setup(String secret, String otpauthUrl) {}

    private final TotpService totp;
    private final UserRepository users;

    public TwoFactorService(TotpService totp, UserRepository users) {
        this.totp = totp;
        this.users = users;
    }

    public Status status(String email) {
        User user = find(email);
        boolean hasSecret = user.getTotpSecret() != null && !user.getTotpSecret().isEmpty();
        return new Status(Boolean.TRUE.equals(user.isTwoFactorEnabled()), hasSecret);
    }

    public Setup startSetup(String email) {
        User user = find(email);
        String secret = totp.generateSecret();
        user.setTotpSecret(secret);
        users.save(user);
        return new Setup(secret, totp.getOtpAuthUrl(user.getEmail(), secret));
    }

    public void enable(String email, String code) {
        User user = find(email);
        if (!totp.verifyCode(user.getTotpSecret(), code)) {
            throw new UnauthorizedException("Invalid verification code. Please try again.");
        }
        user.setTwoFactorEnabled(true);
        users.save(user);
    }

    public void disable(String email) {
        User user = find(email);
        user.setTwoFactorEnabled(false);
        user.setTotpSecret(null);
        users.save(user);
    }

    private User find(String email) {
        return users.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User", "email", email));
    }
}
