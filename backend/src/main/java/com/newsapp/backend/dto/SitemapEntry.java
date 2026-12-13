package com.newsapp.backend.dto;

import java.time.Instant;

public record SitemapEntry(String slug, String title, String categorySlug,
                           Instant publishedAt, Instant updatedAt) {}