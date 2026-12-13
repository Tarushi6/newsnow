package com.newsapp.backend.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.Instant;

@Entity
@Table(name = "articles", indexes = {
        @Index(name = "idx_article_status_published", columnList = "status, publishedAt DESC"),
        @Index(name = "idx_article_slug", columnList = "slug")
})
@Getter @Setter @NoArgsConstructor
public class Article {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, unique = true)
    private String slug;

    @Column(length = 500)
    private String summary;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String body;

    private String coverImageUrl;
    private String authorName;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    private Category category;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ArticleStatus status = ArticleStatus.DRAFT;

    private boolean breaking;
    private boolean featured;
    private String stateCode;      // e.g. "CA", "TX" for local news

    private Instant publishedAt;
    private Instant scheduledAt;   // when a SCHEDULED article should go live
    private Instant updatedAt;
    private String createdBy;      // email of the staff member who created it
    private Instant createdAt = Instant.now();
    private long viewCount;
}