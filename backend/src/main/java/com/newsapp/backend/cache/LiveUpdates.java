package com.newsapp.backend.cache;

import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;

@Slf4j
@Component
public class LiveUpdates {
    private static final int MAX_CLIENTS = 5000;
    private static final long TIMEOUT_MS = 30 * 60 * 1000L; // browsers reconnect by themselves

    private final Set<SseEmitter> clients = ConcurrentHashMap.newKeySet();

    public SseEmitter subscribe() {
        if (clients.size() >= MAX_CLIENTS) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE, "Too many live connections");
        }
        SseEmitter emitter = new SseEmitter(TIMEOUT_MS);
        emitter.onCompletion(() -> clients.remove(emitter));
        emitter.onTimeout(() -> {
            clients.remove(emitter);
            emitter.complete();
        });
        emitter.onError(e -> clients.remove(emitter));
        clients.add(emitter);

        try {
            emitter.send(SseEmitter.event().name("hello").data("connected"));
        } catch (Exception e) {
            clients.remove(emitter);
        }
        return emitter;
    }

    /** Tells every open browser that something changed. */
    public void broadcast() {
        String stamp = String.valueOf(System.currentTimeMillis());
        for (SseEmitter emitter : clients) {
            try {
                emitter.send(SseEmitter.event().name("refresh").data(stamp));
            } catch (Exception e) {
                clients.remove(emitter);
            }
        }
    }

    // Keeps idle connections open through proxies and clears out dead ones.
    @Scheduled(fixedRate = 25_000)
    public void heartbeat() {
        for (SseEmitter emitter : clients) {
            try {
                emitter.send(SseEmitter.event().comment("keepalive"));
            } catch (Exception e) {
                clients.remove(emitter);
            }
        }
    }
}