
package com.newsapp.backend.controller;

import com.newsapp.backend.dto.*;
import com.newsapp.backend.service.ArticleService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:3000")
public class ArticleController {

    private final ArticleService service;

    @GetMapping("/articles")
    public Page<ArticleResponse> list(
            @RequestParam(required = false) String category,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {

        return service.list(category, page, size);
    }

    @GetMapping("/articles/{slug}")
    public ArticleResponse get(@PathVariable String slug) {

        return service.getBySlug(slug);
    }



}
