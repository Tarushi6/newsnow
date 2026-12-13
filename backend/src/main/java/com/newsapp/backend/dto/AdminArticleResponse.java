package com.newsapp.backend.dto;

import com.newsapp.backend.model.Article;
import com.newsapp.backend.model.ArticleStatus;
import java.time.Instant;

public record AdminArticleResponse(
        Long id, String title, String slug, String summary, String body,
        String coverImageUrl, String authorName, String category, String categorySlug,
        boolean breaking, boolean featured, String stateCode,
        ArticleStatus status, Instant scheduledAt, Instant publishedAt,
        Instant updatedAt, String createdBy) {

    public static AdminArticleResponse from(Article a) {
        return new AdminArticleResponse(a.getId(), a.getTitle(), a.getSlug(), a.getSummary(),
                a.getBody(), a.getCoverImageUrl(), a.getAuthorName(),
                a.getCategory().getName(), a.getCategory().getSlug(),
                a.isBreaking(), a.isFeatured(), a.getStateCode(),
                a.getStatus(), a.getScheduledAt(), a.getPublishedAt(),
                a.getUpdatedAt(), a.getCreatedBy());
    }
}