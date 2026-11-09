package com.example.backend.timer;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.backend.ActivityEntry;
import com.example.backend.time.TimeMath;
import com.example.demo.config.CurrentUser;

@RestController
@RequestMapping("/api/timer")
public class TimerController {

    private final TimerService service;
    private final CurrentUser currentUser;

    public TimerController(TimerService service, CurrentUser currentUser) {
        this.service = service;
        this.currentUser = currentUser;
    }

    @GetMapping("/current")
    public ResponseEntity<TimerDTO> current() {
        return service.current(currentUser.email())
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.noContent().build());
    }

    @PostMapping("/start")
    public ResponseEntity<TimerDTO> start(@RequestBody StartTimerRequest request) {
        return ResponseEntity.ok(service.start(request, currentUser.email()));
    }

    @PutMapping("/current")
    public ResponseEntity<TimerDTO> update(@RequestBody StartTimerRequest request) {
        return ResponseEntity.ok(service.update(request, currentUser.email()));
    }

    @PostMapping("/stop")
    public ResponseEntity<Map<String, Object>> stop(@RequestBody(required = false) StopTimerRequest request) {
        ActivityEntry saved = service.stop(currentUser.email(), request != null ? request.getStoppedAt() : null);

        Map<String, Object> result = new HashMap<>();
        result.put("activityId", saved.getId());
        result.put("category", saved.getCategory());
        result.put("projectName", saved.getProjectName());
        result.put("entryDate", saved.getEntryDate() != null ? saved.getEntryDate().toString() : null);
        result.put("startTime", saved.getStartTime());
        result.put("endTime", saved.getEndTime());
        result.put("billable", saved.isBillable());
        result.put("durationHours", TimeMath.roundHours(saved.durationHours()));
        result.put("message", "Logged " + TimeMath.describeDuration(
                TimeMath.minutesBetween(saved.getStartTime(), saved.getEndTime())));
        return ResponseEntity.ok(result);
    }

    @DeleteMapping("/current")
    public ResponseEntity<Map<String, String>> discard() {
        boolean discarded = service.discard(currentUser.email());

        Map<String, String> result = new HashMap<>();
        result.put("message", discarded ? "Timer discarded" : "No timer was running");
        return ResponseEntity.ok(result);
    }
}
