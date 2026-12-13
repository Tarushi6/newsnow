package com.newsapp.backend.controller;

import com.newsapp.backend.dto.CommentPage;
import com.newsapp.backend.dto.CommentRequest;
import com.newsapp.backend.dto.CommentResponse;
import com.newsapp.backend.service.CommentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
public class CommentController {
    private final CommentService service;

    // Public. If the reader is signed in, their own comments are marked "mine".
    @GetMapping("/api/comments/{slug}")
    public CommentPage list(@PathVariable String slug,
                            @RequestParam(defaultValue = "0") int page,
                            Authentication auth) {
        return service.list(slug, page, auth == null ? null : auth.getName());
    }

    @PostMapping("/api/comments/{slug}")
    public CommentResponse add(@PathVariable String slug,
                               @Valid @RequestBody CommentRequest req,
                               Authentication auth) {
        return service.add(slug, req.body(), auth.getName());
    }

    @DeleteMapping("/api/comments/item/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id, Authentication auth) {
        service.delete(id, auth);
    }
}