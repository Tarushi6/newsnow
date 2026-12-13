package com.newsapp.backend.repository;

import com.newsapp.backend.dto.BreakingItem;
import com.newsapp.backend.model.Article;
import com.newsapp.backend.model.ArticleStatus;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import org.springframework.data.repository.query.Param;

import java.time.Instant;
import java.util.List;

public interface BreakingRepository extends Repository<Article, Long> {

    @Query("""
            select new com.newsapp.backend.dto.BreakingItem(a.id, a.title, a.slug)
            from Article a
            where a.status = :status and a.breaking = true and a.publishedAt >= :since
            order by a.publishedAt desc
            """)
    List<BreakingItem> recent(@Param("status") ArticleStatus status,
                              @Param("since") Instant since, Pageable pageable);
}