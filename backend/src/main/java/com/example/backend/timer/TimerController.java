package com.example.backend.timer;

import java.util.HashMap;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.example.backend.ActivityEntry;
import com.example.backend.time.TimeMath;

@RestController
@RequestMapping("/api/timer")
public class TimerController {

    private final TimerService service;

    public TimerController(TimerService service) {
        this.service = service;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping("/current")
    public ResponseEntity<TimerDTO> current() {
        return service.current(getCurrentUserEmail())
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.noContent().build());
    }

    @PostMapping("/start")
    public ResponseEntity<TimerDTO> start(@RequestBody StartTimerRequest request) {
        return ResponseEntity.ok(service.start(request, getCurrentUserEmail()));
    }

    @PutMapping("/current")
    public ResponseEntity<TimerDTO> update(@RequestBody StartTimerRequest request) {
        return ResponseEntity.ok(service.update(request, getCurrentUserEmail()));
    }

    @PostMapping("/stop")
    public ResponseEntity<Map<String, Object>> stop(@RequestBody(required = false) StopTimerRequest request) {
        ActivityEntry saved = service.stop(getCurrentUserEmail(), request != null ? request.getStoppedAt() : null);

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
        boolean discarded = service.discard(getCurrentUserEmail());

        Map<String, String> result = new HashMap<>();
        result.put("message", discarded ? "Timer discarded" : "No timer was running");
        return ResponseEntity.ok(result);
    }
}
