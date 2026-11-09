package com.example.backend.calendar;

import com.example.demo.config.CurrentUser;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/calendar-feeds")
public class CalendarFeedController {

    private final CalendarFeedService service;
    private final CurrentUser currentUser;

    public CalendarFeedController(CalendarFeedService service, CurrentUser currentUser) {
        this.service = service;
        this.currentUser = currentUser;
    }

    @GetMapping
    public List<CalendarFeedDTO> list() {
        return service.list(currentUser.email()).stream().map(CalendarFeedDTO::from).toList();
    }

    @PostMapping
    public CalendarFeedDTO add(@RequestBody Map<String, String> body) {
        return CalendarFeedDTO.from(service.add(body.get("name"), body.get("url"), currentUser.email()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remove(@PathVariable Long id) {
        service.remove(id, currentUser.email());
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/events")
    public CalendarFeedService.EventsResult events(@RequestParam String from, @RequestParam String to) {
        return service.events(currentUser.email(), LocalDate.parse(from), LocalDate.parse(to));
    }
}
