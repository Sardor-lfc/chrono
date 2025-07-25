package com.example.demo.service;

import org.springframework.stereotype.Service;
import javax.crypto.KeyGenerator;
import javax.crypto.SecretKey;
import javax.crypto.spec.SecretKeySpec;
import java.util.Base64;
import java.time.Instant;
// Note: TimeBasedOneTimePasswordGenerator needs to be added as a dependency or implemented

@Service
public class TotpService {
    // private final TimeBasedOneTimePasswordGenerator totp = new TimeBasedOneTimePasswordGenerator();

    public String generateSecret() throws Exception {
        KeyGenerator keyGen = KeyGenerator.getInstance("HmacSHA1");
        keyGen.init(160);
        SecretKey secretKey = keyGen.generateKey();
        return Base64.getEncoder().encodeToString(secretKey.getEncoded());
    }
    
    public String getOtpAuthUrl(String email, String secret) {
        return "otpauth://totp/MyApp:" + email + "?secret=" + secret + "&issuer=MyApp";
    }

    public boolean verifyCode(String secret, String code) throws Exception {
        SecretKey key = new SecretKeySpec(Base64.getDecoder().decode(secret), "HmacSHA1");
        // Note: This method needs TimeBasedOneTimePasswordGenerator implementation
        // int expectedCode = totp.generateOneTimePassword(key, Instant.now());
        // return Integer.parseInt(code) == expectedCode;
        
        // Placeholder return until TOTP library is added
        return false;
    }
}
