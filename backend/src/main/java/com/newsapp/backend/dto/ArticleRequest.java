package com.newsapp.backend.dto;

import com.newsapp.backend.model.ArticleStatus;
import jakarta.validation.constraints.NotBlank;
import java.time.Instant;

public record ArticleRequest(
        @NotBlank String title,
        String summary,
        @NotBlank String body,
        String coverImageUrl,
        String authorName,
        @NotBlank String categorySlug,
        Boolean breaking,
        Boolean featured,
        String stateCode,
        ArticleStatus status,       // DRAFT, REVIEW, SCHEDULED, PUBLISHED (default DRAFT)
        Instant scheduledAt) {}     // required only when status = SCHEDULED