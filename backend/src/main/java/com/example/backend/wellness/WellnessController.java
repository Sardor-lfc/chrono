package com.example.backend.wellness;

import com.example.demo.config.CurrentUser;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/wellness")
public class WellnessController {

    private final WellnessService service;
    private final CurrentUser currentUser;

    public WellnessController(WellnessService service, CurrentUser currentUser) {
        this.service = service;
        this.currentUser = currentUser;
    }

    @GetMapping("/team")
    public ResponseEntity<WellnessDTOs.TeamBoard> team() {
        return ResponseEntity.ok(service.board(currentUser.email()));
    }

    @GetMapping("/members/{memberId}/logs")
    public ResponseEntity<List<WellnessDTOs.WorkLogView>> logs(
            @PathVariable Long memberId,
            @RequestParam(required = false) String from,
            @RequestParam(required = false) String to) {

        return ResponseEntity.ok(service.logsFor(currentUser.email(), memberId, from, to));
    }

    @PostMapping("/members/{memberId}/logs")
    public ResponseEntity<WellnessDTOs.WorkLogView> addLog(
            @PathVariable Long memberId,
            @RequestBody WellnessDTOs.WorkLogRequest request) {

        return ResponseEntity.ok(service.addLog(currentUser.email(), memberId, request));
    }

    @DeleteMapping("/members/{memberId}/logs/{logId}")
    public ResponseEntity<Void> deleteLog(@PathVariable Long memberId, @PathVariable Long logId) {
        service.deleteLog(currentUser.email(), memberId, logId);
        return ResponseEntity.noContent().build();
    }
}
