package com.newsapp.backend.cache;

import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;
import org.springframework.web.util.ContentCachingResponseWrapper;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Set;

@Component
@RequiredArgsConstructor
public class ResponseCacheFilter extends OncePerRequestFilter {
    private static final List<String> PREFIXES =
            List.of("/api/breaking" ,"/api/articles", "/api/local", "/api/seo", "/api/trending");

    // Only these query parameters are cached, so nobody can flood Redis with made-up URLs.
    private static final Set<String> ALLOWED_PARAMS = Set.of("category", "page", "size", "limit");

    private final ResponseCache cache;

    @Override
    protected void doFilterInternal(HttpServletRequest req, HttpServletResponse res,
                                    FilterChain chain) throws ServletException, IOException {
        if ("GET".equals(req.getMethod()) && isCacheable(req)) {
            String version = cache.version();
            if (version != null) {
                serveOrStore(req, res, chain, version);
                return;
            }
        }

        chain.doFilter(req, res);

        // Any successful change to articles makes every cached page stale immediately.
        if (isArticleWrite(req) && res.getStatus() < 300) {
            cache.invalidate();
        }
    }

    private void serveOrStore(HttpServletRequest req, HttpServletResponse res,
                              FilterChain chain, String version) throws ServletException, IOException {
        String query = req.getQueryString();
        String key = "rc:" + version + ":" + req.getRequestURI() + (query == null ? "" : "?" + query);

        String hit = cache.get(key);
        if (hit != null) {
            byte[] bytes = hit.getBytes(StandardCharsets.UTF_8);
            res.setStatus(HttpServletResponse.SC_OK);
            res.setContentType("application/json;charset=UTF-8");
            res.setContentLength(bytes.length);
            res.setHeader("X-Cache", "HIT");
            res.getOutputStream().write(bytes);
            return;
        }

        ContentCachingResponseWrapper wrapped = new ContentCachingResponseWrapper(res);
        try {
            chain.doFilter(req, wrapped);
            String type = wrapped.getContentType();
            byte[] body = wrapped.getContentAsByteArray();
            if (wrapped.getStatus() == 200 && type != null
                    && type.startsWith("application/json") && body.length > 0) {
                cache.put(key, new String(body, StandardCharsets.UTF_8));
            }
            wrapped.setHeader("X-Cache", "MISS");
        } finally {
            wrapped.copyBodyToResponse();
        }
    }

    private boolean isCacheable(HttpServletRequest req) {
        String path = req.getRequestURI();
        if (PREFIXES.stream().noneMatch(path::startsWith)) return false;
        String query = req.getQueryString();
        if (query != null && query.length() > 200) return false;
        return ALLOWED_PARAMS.containsAll(req.getParameterMap().keySet());
    }

    private boolean isArticleWrite(HttpServletRequest req) {
        String m = req.getMethod();
        return !"GET".equals(m) && !"HEAD".equals(m) && !"OPTIONS".equals(m)
                && req.getRequestURI().startsWith("/api/admin/articles");
    }
}