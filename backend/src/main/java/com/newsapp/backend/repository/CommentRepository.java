package com.newsapp.backend.repository;

import com.newsapp.backend.model.Comment;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CommentRepository extends JpaRepository<Comment, Long> {

    @Query("""
            select c from Comment c join fetch c.user
            where c.article.id = :articleId
            order by c.createdAt desc
            """)
    Slice<Comment> page(@Param("articleId") Long articleId, Pageable pageable);

    @Query("select count(c) from Comment c where c.article.id = :articleId")
    long countFor(@Param("articleId") Long articleId);
}