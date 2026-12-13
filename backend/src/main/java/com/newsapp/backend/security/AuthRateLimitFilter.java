package com.newsapp.backend.security;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Duration;

@Component
public class AuthRateLimitFilter extends OncePerRequestFilter {
    private static final Duration WINDOW = Duration.ofMinutes(15);

    private final StringRedisTemplate redis;
    private final int maxAttempts;

    public AuthRateLimitFilter(StringRedisTemplate redis,
                               @Value("${app.rate-limit.auth-attempts}") int maxAttempts) {
        this.redis = redis;
        this.maxAttempts = maxAttempts;
    }

    @Override
    protected boolean shouldNotFilter(HttpServletRequest req) {
        String path = req.getRequestURI();
        return !"POST".equals(req.getMethod())
                || !(path.equals("/api/auth/login") || path.equals("/api/auth/register"));
    }

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res,
                                    FilterChain chain) throws ServletException, IOException {
        try {
            String key = "auth:rate:" + req.getRequestURI() + ":" + req.getRemoteAddr();
            Long attempts = redis.opsForValue().increment(key);
            if (attempts != null && attempts == 1) redis.expire(key, WINDOW);
            if (attempts != null && attempts > maxAttempts) {
                res.setStatus(429);
                res.setContentType("application/json");
                res.getWriter().write("{\"message\":\"Too many attempts. Please try again in a few minutes.\"}");
                return;
            }
        } catch (Exception e) {
            // Redis unavailable: never lock people out because of it
        }
        chain.doFilter(req, res);
    }
}