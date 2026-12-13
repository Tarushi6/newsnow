package com.newsapp.backend.cache;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Component;

import java.time.Duration;

@Slf4j
@Component
@RequiredArgsConstructor
public class ResponseCache {
    private static final Duration TTL = Duration.ofSeconds(60);
    private static final String VERSION_KEY = "rc:version";

    private final StringRedisTemplate redis;
    private volatile long downUntil = 0;

    /** Current cache generation, or null when Redis is unavailable. */
    public String version() {
        if (isDown()) return null;
        try {
            String v = redis.opsForValue().get(VERSION_KEY);
            return v == null ? "0" : v;
        } catch (Exception e) {
            markDown(e);
            return null;
        }
    }

    public String get(String key) {
        if (isDown()) return null;
        try {
            return redis.opsForValue().get(key);
        } catch (Exception e) {
            markDown(e);
            return null;
        }
    }

    public void put(String key, String body) {
        if (isDown()) return;
        try {
            redis.opsForValue().set(key, body, TTL);
        } catch (Exception e) {
            markDown(e);
        }
    }

    /** Makes every cached response stale at once; the old entries just expire. */
    public void invalidate() {
        try {
            redis.opsForValue().increment(VERSION_KEY);
        } catch (Exception e) {
            markDown(e);
        }
    }

    private boolean isDown() {
        return System.currentTimeMillis() < downUntil;
    }

    // After a Redis failure, skip Redis for 10 seconds instead of timing out on every request.
    private void markDown(Exception e) {
        downUntil = System.currentTimeMillis() + 10_000;
        log.warn("Redis unavailable, skipping the cache for 10s: {}", e.getMessage());
    }
}