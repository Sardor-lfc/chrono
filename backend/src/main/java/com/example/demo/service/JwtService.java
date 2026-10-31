package com.example.demo.service;

import io.jsonwebtoken.*;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import jakarta.annotation.PostConstruct;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.function.Function;

@Service
public class JwtService {

    // token type, so a half finished login can't be used as a real session
    private static final String TYPE_ACCESS = "access";
    private static final String TYPE_PRE_AUTH = "pre_auth";
    private static final String CLAIM_TYPE = "typ";
    private static final String CLAIM_SESSION = "sid";
    private static final long PRE_AUTH_EXPIRATION = 5 * 60 * 1000L;

    @Value("${jwt.secret}")
    private String secretKey;

    @Value("${jwt.expiration:86400000}") // 24 hours
    private long jwtExpiration;

    // fail at startup instead of on the first login
    @PostConstruct
    void validateSecret() {
        if (secretKey == null || secretKey.isBlank()) {
            throw new IllegalStateException("jwt.secret is not set");
        }
        if (Decoders.BASE64.decode(secretKey).length < 32) {
            throw new IllegalStateException("jwt.secret must decode to at least 32 bytes for HS256");
        }
    }

    public String extractUsername(String token) {
        return extractClaim(token, Claims::getSubject);
    }

    public <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    public String generateToken(UserDetails userDetails) {
        return generateToken(new HashMap<>(), userDetails);
    }

    public String generateToken(UserDetails userDetails, String sessionId) {
        return generateToken(Map.of(CLAIM_SESSION, sessionId), userDetails);
    }

    public String generateToken(Map<String, Object> extraClaims, UserDetails userDetails) {
        Map<String, Object> claims = new HashMap<>(extraClaims);
        claims.put(CLAIM_TYPE, TYPE_ACCESS);
        return buildToken(claims, userDetails.getUsername(), jwtExpiration);
    }

    // short lived token for the 2FA step, rejected everywhere else
    public String generatePreAuthToken(String email) {
        Map<String, Object> claims = new HashMap<>();
        claims.put(CLAIM_TYPE, TYPE_PRE_AUTH);
        return buildToken(claims, email, PRE_AUTH_EXPIRATION);
    }

    // older tokens have no typ claim, treat them as access so they keep working
    private String extractTokenType(String token) {
        String type = extractClaim(token, claims -> claims.get(CLAIM_TYPE, String.class));
        return type != null ? type : TYPE_ACCESS;
    }

    public String extractSessionId(String token) {
        return extractClaim(token, claims -> claims.get(CLAIM_SESSION, String.class));
    }

    public boolean isPreAuthToken(String token) {
        return TYPE_PRE_AUTH.equals(extractTokenType(token));
    }

    public boolean isPreAuthTokenValid(String token, String email) {
        if (token == null || email == null) {
            return false;
        }
        try {
            return isPreAuthToken(token)
                && email.equalsIgnoreCase(extractUsername(token))
                && !isTokenExpired(token);
        } catch (JwtException | IllegalArgumentException e) {
            return false;
        }
    }

    private String buildToken(
            Map<String, Object> extraClaims,
            String subject,
            long expiration
    ) {
        return Jwts
                .builder()
                .setClaims(extraClaims)
                .setSubject(subject)
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + expiration))
                .signWith(getSignInKey(), SignatureAlgorithm.HS256)
                .compact();
    }

    public boolean isTokenValid(String token, UserDetails userDetails) {
        final String username = extractUsername(token);
        return username.equals(userDetails.getUsername())
            && TYPE_ACCESS.equals(extractTokenType(token))
            && !isTokenExpired(token);
    }

    private boolean isTokenExpired(String token) {
        return extractExpiration(token).before(new Date());
    }

    private Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    private Claims extractAllClaims(String token) {
        return Jwts
                .parserBuilder()
                .setSigningKey(getSignInKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    private Key getSignInKey() {
        byte[] keyBytes = Decoders.BASE64.decode(secretKey);
        return Keys.hmacShaKeyFor(keyBytes);
    }
} 