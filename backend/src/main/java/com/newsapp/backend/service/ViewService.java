package com.newsapp.backend.service;

import com.newsapp.backend.repository.ViewRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.data.redis.core.ZSetOperations;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Slf4j
@Service
@RequiredArgsConstructor
public class ViewService {
    private static final String PENDING = "views:pending";
    private static final Duration DEDUPE = Duration.ofMinutes(30);
    private static final DateTimeFormatter DAY =
            DateTimeFormatter.ofPattern("yyyy-MM-dd").withZone(ZoneOffset.UTC);

    private final StringRedisTemplate redis;
    private final ViewRepository views;

    /** Counts one view per visitor per article every 30 minutes. */
    public void record(Long articleId, String visitorKey) {
        try {
            String id = String.valueOf(articleId);
            Boolean first = redis.opsForValue()
                    .setIfAbsent("viewed:" + id + ":" + visitorKey, "1", DEDUPE);
            if (!Boolean.TRUE.equals(first)) return;

            redis.opsForHash().increment(PENDING, id, 1);

            String dayKey = "trending:" + DAY.format(Instant.now());
            redis.opsForZSet().incrementScore(dayKey, id, 1);
            redis.expire(dayKey, Duration.ofDays(3));
        } catch (Exception e) {
            log.warn("View not counted (Redis unavailable): {}", e.getMessage());
        }
    }

    /** Moves counts from Redis into Postgres once a minute. */
    @Scheduled(fixedDelay = 60_000)
    public void flush() {
        Map<Object, Object> pending;
        try {
            pending = redis.opsForHash().entries(PENDING);
        } catch (Exception e) {
            log.warn("View flush skipped (Redis unavailable): {}", e.getMessage());
            return;
        }

        for (Map.Entry<Object, Object> entry : pending.entrySet()) {
            try {
                String field = entry.getKey().toString();
                long count = Long.parseLong(entry.getValue().toString());
                if (count > 0) {
                    views.addViews(Long.parseLong(field), count);
                    // Subtract only what was saved, so views that arrived meanwhile are kept.
                    Long left = redis.opsForHash().increment(PENDING, field, -count);
                    if (left != null && left <= 0) redis.opsForHash().delete(PENDING, field);
                } else {
                    redis.opsForHash().delete(PENDING, field);
                }
            } catch (Exception e) {
                log.warn("Could not flush views for article {}: {}", entry.getKey(), e.getMessage());
            }
        }
    }

    /** Article ids ordered by views over today and yesterday. */
    public List<Long> trendingIds(int limit) {
        try {
            Map<String, Double> scores = new HashMap<>();
            for (int daysAgo = 0; daysAgo <= 1; daysAgo++) {
                String key = "trending:" + DAY.format(Instant.now().minus(Duration.ofDays(daysAgo)));
                Set<ZSetOperations.TypedTuple<String>> top =
                        redis.opsForZSet().reverseRangeWithScores(key, 0, 19);
                if (top == null) continue;
                for (ZSetOperations.TypedTuple<String> t : top) {
                    if (t.getValue() != null && t.getScore() != null) {
                        scores.merge(t.getValue(), t.getScore(), Double::sum);
                    }
                }
            }
            return scores.entrySet().stream()
                    .sorted(Map.Entry.<String, Double>comparingByValue().reversed())
                    .limit(limit)
                    .map(e -> Long.parseLong(e.getKey()))
                    .toList();
        } catch (Exception e) {
            return List.of();
        }
    }
}