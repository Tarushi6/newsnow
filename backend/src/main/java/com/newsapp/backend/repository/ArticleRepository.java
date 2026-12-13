package com.newsapp.backend.repository;

import com.newsapp.backend.model.Article;
import com.newsapp.backend.model.ArticleStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;
import java.util.Optional;

public interface ArticleRepository extends JpaRepository<Article, Long> {

    Page<Article> findByStatusOrderByPublishedAtDesc(ArticleStatus status, Pageable pageable);

    Page<Article> findByStatusAndCategory_SlugOrderByPublishedAtDesc(
            ArticleStatus status, String categorySlug, Pageable pageable);

    Optional<Article> findBySlugAndStatus(String slug, ArticleStatus status);

    boolean existsBySlug(String slug);

    Page<Article> findAllByOrderByCreatedAtDesc(Pageable pageable);

    Page<Article> findByStatusOrderByCreatedAtDesc(ArticleStatus status, Pageable pageable);

    Page<Article> findByCreatedByOrderByCreatedAtDesc(String createdBy, Pageable pageable);

    List<Article> findByStatusAndScheduledAtLessThanEqual(ArticleStatus status, Instant time);

    // ---------- search ----------

    @Query(value = """
            select a from Article a join fetch a.category
            where a.status = :status
              and (lower(a.title) like :p or lower(a.summary) like :p or lower(a.body) like :p)
            order by case when lower(a.title) like :p then 0 else 1 end, a.publishedAt desc
            """,
            countQuery = """
            select count(a) from Article a
            where a.status = :status
              and (lower(a.title) like :p or lower(a.summary) like :p or lower(a.body) like :p)
            """)
    Page<Article> search(@Param("status") ArticleStatus status,
                         @Param("p") String pattern, Pageable pageable);

    @Query("""
            select a from Article a join fetch a.category
            where a.status = :status and lower(a.title) like :p
            order by a.publishedAt desc
            """)
    List<Article> suggest(@Param("status") ArticleStatus status,
                          @Param("p") String pattern, Pageable pageable);
}