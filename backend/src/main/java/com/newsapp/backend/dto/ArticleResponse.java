package com.newsapp.backend.dto;

import com.newsapp.backend.model.Article;
import java.time.Instant;

public record ArticleResponse(
        Long id, String title, String slug, String summary, String body,
        String coverImageUrl, String authorName, String category, String categorySlug,
        boolean breaking, boolean featured, String stateCode, Instant publishedAt,
        Instant updatedAt) {

    public static ArticleResponse from(Article a) {
        return new ArticleResponse(a.getId(), a.getTitle(), a.getSlug(), a.getSummary(),
                a.getBody(), a.getCoverImageUrl(), a.getAuthorName(),
                a.getCategory().getName(), a.getCategory().getSlug(),
                a.isBreaking(), a.isFeatured(), a.getStateCode(), a.getPublishedAt(),
                a.getUpdatedAt());
    }
}