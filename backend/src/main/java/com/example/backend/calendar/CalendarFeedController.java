package com.example.backend.calendar;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/calendar-feeds")
public class CalendarFeedController {

    private final CalendarFeedService service;

    public CalendarFeedController(CalendarFeedService service) {
        this.service = service;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping
    public List<CalendarFeedDTO> list() {
        return service.list(getCurrentUserEmail()).stream().map(CalendarFeedDTO::from).toList();
    }

    @PostMapping
    public CalendarFeedDTO add(@RequestBody Map<String, String> body) {
        return CalendarFeedDTO.from(service.add(body.get("name"), body.get("url"), getCurrentUserEmail()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remove(@PathVariable Long id) {
        service.remove(id, getCurrentUserEmail());
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/events")
    public CalendarFeedService.EventsResult events(@RequestParam String from, @RequestParam String to) {
        return service.events(getCurrentUserEmail(), LocalDate.parse(from), LocalDate.parse(to));
    }
}
