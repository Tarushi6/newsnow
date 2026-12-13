package com.newsapp.backend.controller;

import com.newsapp.backend.dto.ArticleResponse;
import com.newsapp.backend.model.ArticleStatus;
import com.newsapp.backend.repository.ArticleRepository;
import com.newsapp.backend.service.TrendingService;
import com.newsapp.backend.service.ViewService;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.util.DigestUtils;
import org.springframework.web.bind.annotation.*;

import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
@RequiredArgsConstructor
public class ViewController {
    private final ArticleRepository articles;
    private final ViewService views;
    private final TrendingService trending;

    @PostMapping("/api/views/{slug}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void view(@PathVariable String slug, HttpServletRequest req) {
        articles.findBySlugAndStatus(slug, ArticleStatus.PUBLISHED)
                .ifPresent(a -> views.record(a.getId(), visitorKey(req)));
    }

    @GetMapping("/api/trending")
    public List<ArticleResponse> trending(@RequestParam(defaultValue = "5") int limit) {
        return trending.trending(limit);
    }

    // A hash of IP + browser, so raw IP addresses are never stored.
    private static String visitorKey(HttpServletRequest req) {
        String ua = req.getHeader("User-Agent");
        String raw = req.getRemoteAddr() + "|" + (ua == null ? "" : ua);
        return DigestUtils.md5DigestAsHex(raw.getBytes(StandardCharsets.UTF_8));
    }
}