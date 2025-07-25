package com.example.demo.service;

import org.springframework.stereotype.Service;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import java.security.SecureRandom;
import java.util.Base64;
// Note: TimeBasedOneTimePasswordGenerator needs to be added as a dependency or implemented

@Service
public class TotpService {
    // private final TimeBasedOneTimePasswordGenerator totp = new TimeBasedOneTimePasswordGenerator();

    // Base32 alphabet for encoding
    private static final String BASE32_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";

    public String generateSecret() throws Exception {
        // Generate 20 random bytes (160 bits) for TOTP secret
        SecureRandom random = new SecureRandom();
        byte[] bytes = new byte[20];
        random.nextBytes(bytes);
        
        // Encode to Base32 (required by TOTP standard)
        return encodeBase32(bytes);
    }
    
    public String getOtpAuthUrl(String email, String secret) {
        // Standard otpauth URL format for TOTP
        return String.format(
            "otpauth://totp/%s:%s?secret=%s&issuer=%s&algorithm=SHA1&digits=6&period=30",
            "Chrono", // Issuer name
            email,    // Account name
            secret,   // Base32 encoded secret
            "Chrono"  // Issuer parameter
        );
    }

    public boolean verifyCode(String secret, String code) throws Exception {
        // Note: This method needs TimeBasedOneTimePasswordGenerator implementation
        // SecretKey key = new SecretKeySpec(Base64.getDecoder().decode(secret), "HmacSHA1");
        // int expectedCode = totp.generateOneTimePassword(key, Instant.now());
        // return Integer.parseInt(code) == expectedCode;
        
        // Placeholder return until TOTP library is added
        return false;
    }

    /**
     * Encode bytes to Base32 string (RFC 4648)
     */
    private String encodeBase32(byte[] bytes) {
        StringBuilder result = new StringBuilder();
        int buffer = 0;
        int bitsLeft = 0;
        
        for (byte b : bytes) {
            buffer = (buffer << 8) | (b & 0xFF);
            bitsLeft += 8;
            
            while (bitsLeft >= 5) {
                result.append(BASE32_ALPHABET.charAt((buffer >> (bitsLeft - 5)) & 0x1F));
                bitsLeft -= 5;
            }
        }
        
        if (bitsLeft > 0) {
            result.append(BASE32_ALPHABET.charAt((buffer << (5 - bitsLeft)) & 0x1F));
        }
        
        // Add padding if needed
        while (result.length() % 8 != 0) {
            result.append('=');
        }
        
        return result.toString();
    }
}
