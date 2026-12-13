package com.newsapp.backend.controller;

import com.newsapp.backend.cache.LiveUpdates;
import com.newsapp.backend.dto.BreakingItem;
import com.newsapp.backend.model.ArticleStatus;
import com.newsapp.backend.repository.BreakingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.time.Duration;
import java.time.Instant;
import java.util.List;

@RestController
@RequiredArgsConstructor
public class LiveController {
    // A story counts as "breaking" for this long after it is published.
    private static final Duration WINDOW = Duration.ofHours(12);

    private final BreakingRepository breaking;
    private final LiveUpdates live;

    @GetMapping("/api/breaking")
    public List<BreakingItem> breaking() {
        return breaking.recent(ArticleStatus.PUBLISHED, Instant.now().minus(WINDOW), PageRequest.of(0, 10));
    }

    @GetMapping(path = "/api/stream/breaking", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter stream() {
        return live.subscribe();
    }
}