package com.example.backend.wellness;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wellness")
public class WellnessController {

    private final WellnessService service;

    public WellnessController(WellnessService service) {
        this.service = service;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping("/team")
    public ResponseEntity<WellnessDTOs.TeamBoard> team() {
        return ResponseEntity.ok(service.board(getCurrentUserEmail()));
    }

    @GetMapping("/members/{memberId}/logs")
    public ResponseEntity<List<WellnessDTOs.WorkLogView>> logs(
            @PathVariable Long memberId,
            @RequestParam(required = false) String from,
            @RequestParam(required = false) String to) {

        return ResponseEntity.ok(service.logsFor(getCurrentUserEmail(), memberId, from, to));
    }

    @PostMapping("/members/{memberId}/logs")
    public ResponseEntity<WellnessDTOs.WorkLogView> addLog(
            @PathVariable Long memberId,
            @RequestBody WellnessDTOs.WorkLogRequest request) {

        return ResponseEntity.ok(service.addLog(getCurrentUserEmail(), memberId, request));
    }

    @DeleteMapping("/members/{memberId}/logs/{logId}")
    public ResponseEntity<Void> deleteLog(@PathVariable Long memberId, @PathVariable Long logId) {
        service.deleteLog(getCurrentUserEmail(), memberId, logId);
        return ResponseEntity.noContent().build();
    }
}
