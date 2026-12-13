package com.newsapp.backend.controller;

import com.newsapp.backend.dto.SitemapEntry;
import com.newsapp.backend.model.ArticleStatus;
import com.newsapp.backend.repository.SeoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/seo")
@RequiredArgsConstructor
public class SeoController {
    private final SeoRepository seo;

    @GetMapping("/sitemap")
    public List<SitemapEntry> sitemap() {
        return seo.published(ArticleStatus.PUBLISHED, PageRequest.of(0, 5000));
    }
}