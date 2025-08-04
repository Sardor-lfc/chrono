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
            DefaultCodeVerifier verifier = (DefaultCodeVerifier) codeVerifier;
            verifier.setAllowedTimePeriodDiscrepancy(2);
            
            return codeVerifier.isValidCode(secret, code);
        } catch (Exception e) {
            return false;
        }
    }
}
