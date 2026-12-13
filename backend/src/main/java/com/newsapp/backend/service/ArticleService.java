package com.newsapp.backend.service;

import com.newsapp.backend.dto.*;
import com.newsapp.backend.model.*;
import com.newsapp.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.*;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.Instant;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class ArticleService {
    private final ArticleRepository articles;
    private final CategoryRepository categories;

    // ---------- public (readers) ----------

    @Transactional(readOnly = true)
    public Page<ArticleResponse> list(String categorySlug, int page, int size) {
        Pageable pageable = PageRequest.of(page, Math.min(size, 50));
        Page<Article> result = (categorySlug == null || categorySlug.isBlank())
                ? articles.findByStatusOrderByPublishedAtDesc(ArticleStatus.PUBLISHED, pageable)
                : articles.findByStatusAndCategory_SlugOrderByPublishedAtDesc(
                ArticleStatus.PUBLISHED, categorySlug, pageable);
        return result.map(ArticleResponse::from);
    }

    @Transactional(readOnly = true)
    public ArticleResponse getBySlug(String slug) {
        return articles.findBySlugAndStatus(slug, ArticleStatus.PUBLISHED)
                .map(ArticleResponse::from)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Article not found"));
    }

    // ---------- admin (staff) ----------

    @Transactional(readOnly = true)
    public Page<AdminArticleResponse> adminList(ArticleStatus status, int page, int size,
                                                Authentication auth) {
        Pageable p = PageRequest.of(page, Math.min(size, 50));
        Page<Article> result;
        if (!isEditor(auth)) {
            result = articles.findByCreatedByOrderByCreatedAtDesc(auth.getName(), p); // authors see their own
        } else if (status != null) {
            result = articles.findByStatusOrderByCreatedAtDesc(status, p);
        } else {
            result = articles.findAllByOrderByCreatedAtDesc(p);
        }
        return result.map(AdminArticleResponse::from);
    }

    @Transactional(readOnly = true)
    public AdminArticleResponse adminGet(Long id, Authentication auth) {
        Article a = find(id);
        checkAccess(a, auth);
        return AdminArticleResponse.from(a);
    }

    @Transactional
    public AdminArticleResponse create(ArticleRequest req, Authentication auth) {
        Article a = new Article();
        a.setSlug(uniqueSlug(req.title()));
        a.setCreatedBy(auth.getName());
        apply(a, req, auth);
        return AdminArticleResponse.from(articles.save(a));
    }

    @Transactional
    public AdminArticleResponse update(Long id, ArticleRequest req, Authentication auth) {
        Article a = find(id);
        checkAccess(a, auth);
        apply(a, req, auth);          // slug stays the same so published URLs never break
        return AdminArticleResponse.from(a);
    }

    @Transactional
    public AdminArticleResponse publish(Long id) {
        Article a = find(id);
        a.setStatus(ArticleStatus.PUBLISHED);
        a.setScheduledAt(null);
        if (a.getPublishedAt() == null) a.setPublishedAt(Instant.now());
        a.setUpdatedAt(Instant.now());
        return AdminArticleResponse.from(a);
    }

    @Transactional
    public AdminArticleResponse unpublish(Long id) {
        Article a = find(id);
        a.setStatus(ArticleStatus.DRAFT);
        a.setUpdatedAt(Instant.now());
        return AdminArticleResponse.from(a);
    }

    @Transactional
    public void delete(Long id) {
        articles.delete(find(id));
    }


    // ---------- helpers ----------

    private void apply(Article a, ArticleRequest req, Authentication auth) {
        Category category = categories.findBySlug(req.categorySlug())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Unknown category"));

        ArticleStatus target = req.status() == null ? ArticleStatus.DRAFT : req.status();

        // Authors can only save drafts or submit for review
        if (!isEditor(auth) && target != ArticleStatus.DRAFT && target != ArticleStatus.REVIEW) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN,
                    "Only editors can publish or schedule articles");
        }

        if (target == ArticleStatus.SCHEDULED) {
            if (req.scheduledAt() == null || req.scheduledAt().isBefore(Instant.now())) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "scheduledAt must be a future time");
            }
            a.setScheduledAt(req.scheduledAt());
        } else {
            a.setScheduledAt(null);
        }

        if (target == ArticleStatus.PUBLISHED && a.getPublishedAt() == null) {
            a.setPublishedAt(Instant.now());
        }

        a.setTitle(req.title());
        a.setSummary(req.summary());
        a.setBody(req.body());
        a.setCoverImageUrl(req.coverImageUrl());
        a.setAuthorName(req.authorName());
        a.setCategory(category);
        a.setBreaking(Boolean.TRUE.equals(req.breaking()));
        a.setFeatured(Boolean.TRUE.equals(req.featured()));
        a.setStateCode(req.stateCode());
        a.setStatus(target);
        a.setUpdatedAt(Instant.now());
    }

    private Article find(Long id) {
        return articles.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Article not found"));
    }

    // Editors/Admins can touch anything. Authors only their own articles, and only before publishing.
    private void checkAccess(Article a, Authentication auth) {
        if (isEditor(auth)) return;
        boolean mine = auth.getName().equals(a.getCreatedBy());
        if (!mine || a.getStatus() == ArticleStatus.PUBLISHED || a.getStatus() == ArticleStatus.SCHEDULED) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can't modify this article");
        }
    }

    private boolean isEditor(Authentication auth) {
        return auth.getAuthorities().stream().anyMatch(g ->
                g.getAuthority().equals("ROLE_ADMIN") || g.getAuthority().equals("ROLE_EDITOR"));
    }

    private String uniqueSlug(String title) {
        String base = title.toLowerCase().replaceAll("[^a-z0-9]+", "-").replaceAll("(^-|-$)", "");
        String slug = base;
        while (articles.existsBySlug(slug)) {
            slug = base + "-" + UUID.randomUUID().toString().substring(0, 6);
        }
        return slug;
    }
}