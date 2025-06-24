package com.example.demo.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collections;

import static org.junit.jupiter.api.Assertions.*;

public class JwtServiceTest {

    private JwtService jwtService;

    @BeforeEach
    void setUp() {
        jwtService = new JwtService();
        jwtService.secretKey = "404E635266556A586E3272357538782F413F4428472B4B6250645367566B5970";  // Base64 encoded 256-bit key
        jwtService.jwtExpiration = 1000 * 60 * 60; // 1 hour in milliseconds
    }

    @Test
    void testExtractUsername() {
        UserDetails userDetails = new User("testuser", "password", Collections.emptyList());

        String token = jwtService.generateToken(userDetails);
        String extractedUsername = jwtService.extractUsername(token);

        assertEquals("testuser", extractedUsername);
    }
}
