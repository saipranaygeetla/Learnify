package com.learnify.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;

import java.security.Key;
import java.nio.charset.StandardCharsets;
import java.util.Date;

/**
 * Jwt utility with lazy key initialization and a public setter so Spring can inject the secret.
 * - In container (docker) set env var JWT_SECRET (or set property jwt.secret in application.properties)
 * - JwtConfig will call JwtUtil.setSecret(...) on startup
 */
public class JwtUtil {

    // default fallback secret (development) - PLEASE change in production
    private static volatile String secret = "change-me-to-a-long-secret-key-in-prod-please-changeit";

    // transient signing key constructed from the secret; lazy-initialized
    private static volatile Key KEY = null;

    private static void initKeyIfNeeded() {
        if (KEY == null) {
            synchronized (JwtUtil.class) {
                if (KEY == null) {
                    KEY = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
                }
            }
        }
    }

    /**
     * Called by application startup (JwtConfig) or manually to override secret.
     */
    public static void setSecret(String secretValue) {
        if (secretValue != null && !secretValue.isBlank()) {
            secret = secretValue;
            // reset KEY so it will be recreated from new secret
            KEY = null;
        }
    }

    public static String generateToken(String subject, long ttlMillis) {
        initKeyIfNeeded();
        long now = System.currentTimeMillis();
        return Jwts.builder()
                .setSubject(subject)
                .setIssuedAt(new Date(now))
                .setExpiration(new Date(now + ttlMillis))
                .signWith(KEY)
                .compact();
    }

    public static String getSubject(String token) throws JwtException {
        initKeyIfNeeded();
        return Jwts.parserBuilder().setSigningKey(KEY).build()
                .parseClaimsJws(token).getBody().getSubject();
    }

    public static boolean validate(String token) {
        try {
            initKeyIfNeeded();
            Jwts.parserBuilder().setSigningKey(KEY).build().parseClaimsJws(token);
            return true;
        } catch (JwtException e) {
            return false;
        }
    }
}
