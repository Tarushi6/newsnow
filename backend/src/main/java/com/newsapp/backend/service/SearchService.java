package com.newsapp.backend.service;

import com.newsapp.backend.dto.ArticleResponse;
import com.newsapp.backend.dto.SuggestionResponse;
import com.newsapp.backend.model.ArticleStatus;
import com.newsapp.backend.repository.ArticleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;

@Service
@RequiredArgsConstructor
public class SearchService {
    private final ArticleRepository articles;

    @Transactional(readOnly = true)
    public Page<ArticleResponse> search(String q, int page, int size) {
        String pattern = toPattern(q);
        Pageable pageable = PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 50));
        if (pattern == null) return Page.empty(pageable);
        return articles.search(ArticleStatus.PUBLISHED, pattern, pageable).map(ArticleResponse::from);
    }

    @Transactional(readOnly = true)
    public List<SuggestionResponse> suggest(String q) {
        String pattern = toPattern(q);
        if (pattern == null) return List.of();
        return articles.suggest(ArticleStatus.PUBLISHED, pattern, PageRequest.of(0, 6)).stream()
                .map(a -> new SuggestionResponse(a.getTitle(), a.getSlug(), a.getCategory().getName()))
                .toList();
    }

    // Lower-cases, strips LIKE wildcards typed by users, and requires at least 2 characters.
    private String toPattern(String q) {
        if (q == null) return null;
        String cleaned = q.replaceAll("[%_\\\\]", " ").trim().toLowerCase(Locale.ROOT);
        if (cleaned.length() < 2) return null;
        return "%" + cleaned + "%";
    }
}