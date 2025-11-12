package com.example.backend.gamification.controller;

import com.example.backend.gamification.dto.AchievementProgressDto;
import com.example.backend.gamification.dto.ChallengeProgressDto;
import com.example.backend.gamification.dto.GamificationUserStatsDto;
import com.example.backend.gamification.dto.LeaderboardEntryDto;
import com.example.backend.gamification.service.GamificationService;
import com.example.backend.gamification.service.LeaderboardStreamService;
import java.util.List;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

@RestController
@RequestMapping("/api/gamification")
@CrossOrigin
public class GamificationController {

    private final GamificationService gamificationService;
    private final LeaderboardStreamService leaderboardStreamService;

    public GamificationController(
            GamificationService gamificationService,
            LeaderboardStreamService leaderboardStreamService
    ) {
        this.gamificationService = gamificationService;
        this.leaderboardStreamService = leaderboardStreamService;
    }

    @GetMapping("/user-stats")
    public GamificationUserStatsDto getUserStats(@RequestParam("email") String email) {
        return gamificationService.getUserStats(email);
    }

    @GetMapping("/achievements")
    public List<AchievementProgressDto> getAchievementProgress(@RequestParam("email") String email) {
        return gamificationService.getAchievementProgress(email);
    }

    @GetMapping("/challenges")
    public List<ChallengeProgressDto> getChallengeProgress(@RequestParam("email") String email) {
        return gamificationService.getChallengeProgress(email);
    }

    @GetMapping("/leaderboard")
    public List<LeaderboardEntryDto> getLeaderboard() {
        return gamificationService.getLeaderboard();
    }

    @GetMapping(value = "/leaderboard/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
    public SseEmitter streamLeaderboard() {
        SseEmitter emitter = leaderboardStreamService.subscribe();
        leaderboardStreamService.sendInitialPayload(emitter, gamificationService.getLeaderboard());
        return emitter;
    }
}

