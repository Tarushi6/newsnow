package com.newsapp.backend.repository;

import com.newsapp.backend.dto.SitemapEntry;
import com.newsapp.backend.model.Article;
import com.newsapp.backend.model.ArticleStatus;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface SeoRepository extends Repository<Article, Long> {

    @Query("""
            select new com.newsapp.backend.dto.SitemapEntry(
                a.slug, a.title, a.category.slug, a.publishedAt, a.updatedAt)
            from Article a
            where a.status = :status and a.publishedAt is not null
            order by a.publishedAt desc
            """)
    List<SitemapEntry> published(@Param("status") ArticleStatus status, Pageable pageable);
}