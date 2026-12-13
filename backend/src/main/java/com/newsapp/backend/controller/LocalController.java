package com.newsapp.backend.controller;

import com.newsapp.backend.dto.ArticleResponse;
import com.newsapp.backend.dto.StateCount;
import com.newsapp.backend.model.ArticleStatus;
import com.newsapp.backend.repository.LocalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Locale;

@RestController
@RequestMapping("/api/local")
@RequiredArgsConstructor
public class LocalController {
    private final LocalRepository local;

    @GetMapping("/counts")
    public List<StateCount> counts() {
        return local.counts(ArticleStatus.PUBLISHED);
    }

    @GetMapping("/{code}")
    public Page<ArticleResponse> byState(@PathVariable String code,
                                         @RequestParam(defaultValue = "0") int page,
                                         @RequestParam(defaultValue = "9") int size) {
        String state = code.toUpperCase(Locale.ROOT);
        if (!state.matches("[A-Z]{2}")) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Invalid state code");
        }
        var pageable = PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 50));
        return local.byState(ArticleStatus.PUBLISHED, state, pageable).map(ArticleResponse::from);
    }
}