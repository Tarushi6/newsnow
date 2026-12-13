package com.newsapp.backend.controller;

import com.newsapp.backend.dto.ArticleResponse;
import com.newsapp.backend.dto.SuggestionResponse;
import com.newsapp.backend.service.SearchService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/search")
@RequiredArgsConstructor
public class SearchController {
    private final SearchService service;

    @GetMapping
    public Page<ArticleResponse> search(@RequestParam String q,
                                        @RequestParam(defaultValue = "0") int page,
                                        @RequestParam(defaultValue = "10") int size) {
        return service.search(q, page, size);
    }

    @GetMapping("/suggest")
    public List<SuggestionResponse> suggest(@RequestParam String q) {
        return service.suggest(q);
    }
}