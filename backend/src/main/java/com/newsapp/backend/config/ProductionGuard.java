package com.newsapp.backend.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Component;

/** In production, refuses to start with weak or development settings. */
@Component
@Profile("prod")
public class ProductionGuard {

    public ProductionGuard(@Value("${app.jwt.secret}") String jwtSecret,
                           @Value("${app.admin.password}") String adminPassword,
                           @Value("${app.cors.allowed-origins}") String origins,
                           @Value("${app.guard.allow-local-origins:false}") boolean allowLocalOrigins) {
        if (jwtSecret.length() < 32 || jwtSecret.contains("change-this")) {
            throw new IllegalStateException("JWT_SECRET must be a random string of at least 32 characters.");
        }
        if (adminPassword.length() < 12 || adminPassword.equals("Admin@12345")) {
            throw new IllegalStateException("ADMIN_PASSWORD must be at least 12 characters and not the development default.");
        }
        if (!allowLocalOrigins && (origins.contains("localhost") || origins.contains("127.0.0.1"))) {
            throw new IllegalStateException("CORS_ALLOWED_ORIGINS must list your real website address, not localhost.");
        }
    }
}