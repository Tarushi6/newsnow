package com.newsapp.backend.service;

import com.newsapp.backend.dto.ArticleResponse;
import com.newsapp.backend.model.Article;
import com.newsapp.backend.model.ArticleStatus;
import com.newsapp.backend.repository.ViewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class TrendingService {
    private final ViewService viewService;
    private final ViewRepository repo;

    @Transactional(readOnly = true)
    public List<ArticleResponse> trending(int limit) {
        int n = Math.min(Math.max(limit, 1), 10);
        List<ArticleResponse> out = new ArrayList<>();
        Set<Long> seen = new HashSet<>();

        List<Long> ids = viewService.trendingIds(n);
        if (!ids.isEmpty()) {
            Map<Long, Article> byId = new HashMap<>();
            for (Article a : repo.publishedByIds(ArticleStatus.PUBLISHED, ids)) {
                byId.put(a.getId(), a);
            }
            for (Long id : ids) {
                Article a = byId.get(id);
                if (a != null && seen.add(id)) out.add(ArticleResponse.from(a));
            }
        }

        if (out.size() < n) {
            for (Article a : repo.mostViewed(ArticleStatus.PUBLISHED, PageRequest.of(0, n * 2))) {
                if (out.size() >= n) break;
                if (seen.add(a.getId())) out.add(ArticleResponse.from(a));
            }
        }
        return out;
    }
}