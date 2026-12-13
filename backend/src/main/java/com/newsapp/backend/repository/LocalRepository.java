package com.newsapp.backend.repository;

import com.newsapp.backend.dto.StateCount;
import com.newsapp.backend.model.Article;
import com.newsapp.backend.model.ArticleStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface LocalRepository extends Repository<Article, Long> {

    @Query(value = """
            select a from Article a join fetch a.category
            where a.status = :status and a.stateCode = :state
            order by a.publishedAt desc
            """,
            countQuery = """
            select count(a) from Article a
            where a.status = :status and a.stateCode = :state
            """)
    Page<Article> byState(@Param("status") ArticleStatus status,
                          @Param("state") String state, Pageable pageable);

    @Query("""
            select new com.newsapp.backend.dto.StateCount(a.stateCode, count(a))
            from Article a
            where a.status = :status and a.stateCode is not null and a.stateCode <> ''
            group by a.stateCode
            order by a.stateCode
            """)
    List<StateCount> counts(@Param("status") ArticleStatus status);
}