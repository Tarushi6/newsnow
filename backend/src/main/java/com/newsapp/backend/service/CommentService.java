package com.newsapp.backend.service;

import com.newsapp.backend.dto.CommentPage;
import com.newsapp.backend.dto.CommentResponse;
import com.newsapp.backend.model.Article;
import com.newsapp.backend.model.ArticleStatus;
import com.newsapp.backend.model.Comment;
import com.newsapp.backend.model.User;
import com.newsapp.backend.repository.ArticleRepository;
import com.newsapp.backend.repository.CommentRepository;
import com.newsapp.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Slice;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.Duration;

@Service
@RequiredArgsConstructor
public class CommentService {
    private static final int MAX_LENGTH = 2000;
    private static final int PAGE_SIZE = 20;
    private static final int MAX_PER_MINUTE = 5;

    private final CommentRepository comments;
    private final ArticleRepository articles;
    private final UserRepository users;
    private final StringRedisTemplate redis;

    @Transactional(readOnly = true)
    public CommentPage list(String slug, int page, String viewerEmail) {
        Article article = published(slug);
        Slice<Comment> slice = comments.page(article.getId(), PageRequest.of(Math.max(page, 0), PAGE_SIZE));
        return new CommentPage(
                slice.getContent().stream().map(c -> CommentResponse.from(c, viewerEmail)).toList(),
                slice.hasNext(),
                comments.countFor(article.getId()));
    }

    @Transactional
    public CommentResponse add(String slug, String body, String email) {
        String text = body == null ? "" : body.trim();
        if (text.isEmpty()) throw bad("Write something first");
        if (text.length() > MAX_LENGTH) throw bad("Comments can be up to 2000 characters");

        throttle(email);

        Article article = published(slug);
        User user = users.findByEmail(email.toLowerCase())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Please sign in again"));

        Comment c = new Comment();
        c.setArticle(article);
        c.setUser(user);
        c.setBody(text);
        return CommentResponse.from(comments.save(c), email);
    }

    @Transactional
    public void delete(Long id, Authentication auth) {
        Comment c = comments.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Comment not found"));

        boolean staff = auth.getAuthorities().stream().anyMatch(g ->
                g.getAuthority().equals("ROLE_ADMIN") || g.getAuthority().equals("ROLE_EDITOR"));
        boolean own = c.getUser().getEmail().equalsIgnoreCase(auth.getName());
        if (!staff && !own) throw new ResponseStatusException(HttpStatus.FORBIDDEN, "You can't delete this comment");

        comments.delete(c);
    }

    private Article published(String slug) {
        return articles.findBySlugAndStatus(slug, ArticleStatus.PUBLISHED)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Article not found"));
    }

    // At most 5 comments a minute per account. If Redis is down, commenting still works.
    private void throttle(String email) {
        try {
            String key = "comment:rate:" + email.toLowerCase();
            Long n = redis.opsForValue().increment(key);
            if (n != null && n == 1) redis.expire(key, Duration.ofMinutes(1));
            if (n != null && n > MAX_PER_MINUTE) {
                throw new ResponseStatusException(HttpStatus.TOO_MANY_REQUESTS,
                        "You're commenting too fast. Please wait a minute.");
            }
        } catch (ResponseStatusException e) {
            throw e;
        } catch (Exception e) {
            // Redis unavailable: skip the limit
        }
    }

    private static ResponseStatusException bad(String message) {
        return new ResponseStatusException(HttpStatus.BAD_REQUEST, message);
    }
}