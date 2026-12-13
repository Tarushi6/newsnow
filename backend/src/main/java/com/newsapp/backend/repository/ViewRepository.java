package com.newsapp.backend.repository;

import com.newsapp.backend.model.Article;
import com.newsapp.backend.model.ArticleStatus;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import java.util.Collection;
import java.util.List;

public interface ViewRepository extends Repository<Article, Long> {

    @Modifying
    @Transactional
    @Query("update Article a set a.viewCount = a.viewCount + :n where a.id = :id")
    int addViews(@Param("id") Long id, @Param("n") long n);

    @Query("""
            select a from Article a join fetch a.category
            where a.status = :status and a.id in :ids
            """)
    List<Article> publishedByIds(@Param("status") ArticleStatus status,
                                 @Param("ids") Collection<Long> ids);

    @Query("""
            select a from Article a join fetch a.category
            where a.status = :status
            order by a.viewCount desc, a.publishedAt desc
            """)
    List<Article> mostViewed(@Param("status") ArticleStatus status, Pageable pageable);
}