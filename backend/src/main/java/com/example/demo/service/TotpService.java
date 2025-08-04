package com.example.demo.service;

import org.springframework.stereotype.Service;
import dev.samstevens.totp.code.CodeGenerator;
import dev.samstevens.totp.code.CodeVerifier;
import dev.samstevens.totp.code.DefaultCodeGenerator;
import dev.samstevens.totp.code.DefaultCodeVerifier;
import dev.samstevens.totp.code.HashingAlgorithm;

import dev.samstevens.totp.qr.QrData;
import dev.samstevens.totp.qr.QrDataFactory;
import dev.samstevens.totp.secret.DefaultSecretGenerator;
import dev.samstevens.totp.time.SystemTimeProvider;
import dev.samstevens.totp.time.TimeProvider;

@Service
public class TotpService {
    
    private final DefaultSecretGenerator secretGenerator;
    private final QrDataFactory qrDataFactory;
    private final CodeVerifier codeVerifier;

    public TotpService() {
        this.secretGenerator = new DefaultSecretGenerator();
        this.qrDataFactory = new QrDataFactory(HashingAlgorithm.SHA1, 6, 30);
        
        TimeProvider timeProvider = new SystemTimeProvider();
        CodeGenerator codeGenerator = new DefaultCodeGenerator(HashingAlgorithm.SHA1, 6);
        this.codeVerifier = new DefaultCodeVerifier(codeGenerator, timeProvider);
    }

    public String generateSecret() {
        return secretGenerator.generate();
    }
    
    public String getOtpAuthUrl(String email, String secret) {
        QrData data = qrDataFactory.newBuilder()
                .label(email)
                .secret(secret)
                .issuer("Chrono")
                .build();
        
        return data.getUri();
    }

    public boolean verifyCode(String secret, String code) {
        try {
            System.out.println("=== TOTP Verification Debug ===");
            System.out.println("Input code: '" + code + "' (length: " + code.length() + ")");
            System.out.println("Secret: '" + secret + "' (length: " + secret.length() + ")");
            System.out.println("Current time: " + System.currentTimeMillis() / 1000);
            
            // Try with different time periods to account for clock drift
            DefaultCodeVerifier verifier = (DefaultCodeVerifier) codeVerifier;
            verifier.setAllowedTimePeriodDiscrepancy(2); // Allow +/- 2 time periods (60 seconds)
            
            boolean result = codeVerifier.isValidCode(secret, code);
            System.out.println("TOTP verification result: " + result);
            
            if (!result) {
                // Generate current expected code for debugging
                TimeProvider timeProvider = new SystemTimeProvider();
                CodeGenerator codeGenerator = new DefaultCodeGenerator(HashingAlgorithm.SHA1, 6);
                String expectedCode = codeGenerator.generate(secret, Math.floorDiv(timeProvider.getTime(), 30));
                System.out.println("Expected code at current time: " + expectedCode);
            }
            
            System.out.println("=== End Debug ===");
            return result;
        } catch (Exception e) {
            System.out.println("Exception during TOTP verification: " + e.getMessage());
            e.printStackTrace();
            return false;
        }
    }
}
