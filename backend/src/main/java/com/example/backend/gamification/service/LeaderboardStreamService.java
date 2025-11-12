package com.example.backend.gamification.service;

import com.example.backend.gamification.dto.LeaderboardEntryDto;
import java.io.IOException;
import java.util.List;
import java.util.Set;
import java.util.concurrent.CopyOnWriteArraySet;
import org.springframework.stereotype.Service;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@Service
public class LeaderboardStreamService {

    private final Set<SseEmitter> emitters = new CopyOnWriteArraySet<>();

    public SseEmitter subscribe() {
        SseEmitter emitter = new SseEmitter(0L);
        registerEmitter(emitter);
        return emitter;
    }

    public boolean hasSubscribers() {
        return !emitters.isEmpty();
    }

    public void sendInitialPayload(SseEmitter emitter, List<LeaderboardEntryDto> payload) {
        try {
            emitter.send(SseEmitter.event()
                    .name("leaderboard")
                    .data(payload));
        } catch (IOException ex) {
            emitter.completeWithError(ex);
        }
    }

    public void broadcast(List<LeaderboardEntryDto> payload) {
        emitters.forEach(emitter -> {
            try {
                emitter.send(SseEmitter.event()
                        .name("leaderboard")
                        .data(payload));
            } catch (IOException ex) {
                emitter.completeWithError(ex);
                emitters.remove(emitter);
            }
        });
    }

    private void registerEmitter(SseEmitter emitter) {
        emitters.add(emitter);
        emitter.onCompletion(() -> emitters.remove(emitter));
        emitter.onTimeout(() -> {
            emitter.complete();
            emitters.remove(emitter);
        });
        emitter.onError(ex -> emitters.remove(emitter));
    }
}

