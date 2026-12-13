package com.newsapp.backend.service;

import com.newsapp.backend.cache.ResponseCache;
import com.newsapp.backend.model.Article;
import com.newsapp.backend.model.ArticleStatus;
import com.newsapp.backend.repository.ArticleRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.support.TransactionSynchronization;
import org.springframework.transaction.support.TransactionSynchronizationManager;

import java.time.Instant;
import java.util.List;

@Slf4j
@Component
@RequiredArgsConstructor
public class ScheduledPublisher {
    private final ArticleRepository articles;
    private final ResponseCache cache;

    @Scheduled(fixedDelay = 30_000)   // checks every 30 seconds
    @Transactional
    public void publishDue() {
        List<Article> due = articles.findByStatusAndScheduledAtLessThanEqual(
                ArticleStatus.SCHEDULED, Instant.now());

        for (Article a : due) {
            a.setStatus(ArticleStatus.PUBLISHED);
            a.setPublishedAt(a.getScheduledAt());
            a.setScheduledAt(null);
            log.info("Auto-published article {} ({})", a.getId(), a.getSlug());
        }

        if (!due.isEmpty()) {
            TransactionSynchronizationManager.registerSynchronization(new TransactionSynchronization() {
                @Override
                public void afterCommit() {
                    cache.invalidate();
                }
            });
        }
    }
}