package com.newsapp.backend.controller;

import com.newsapp.backend.dto.*;
import com.newsapp.backend.model.ArticleStatus;
import com.newsapp.backend.service.ArticleService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/articles")
@RequiredArgsConstructor
public class AdminArticleController {
    private final ArticleService service;

    @GetMapping
    public Page<AdminArticleResponse> list(@RequestParam(required = false) ArticleStatus status,
                                           @RequestParam(defaultValue = "0") int page,
                                           @RequestParam(defaultValue = "20") int size,
                                           Authentication auth) {
        return service.adminList(status, page, size, auth);
    }

    @GetMapping("/{id}")
    public AdminArticleResponse get(@PathVariable Long id, Authentication auth) {
        return service.adminGet(id, auth);
    }

    @PostMapping
    public AdminArticleResponse create(@Valid @RequestBody ArticleRequest req, Authentication auth) {
        return service.create(req, auth);
    }

    @PutMapping("/{id}")
    public AdminArticleResponse update(@PathVariable Long id,
                                       @Valid @RequestBody ArticleRequest req, Authentication auth) {
        return service.update(id, req, auth);
    }

    @PostMapping("/{id}/publish")
    public AdminArticleResponse publish(@PathVariable Long id) {
        return service.publish(id);
    }

    @PostMapping("/{id}/unpublish")
    public AdminArticleResponse unpublish(@PathVariable Long id) {
        return service.unpublish(id);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}