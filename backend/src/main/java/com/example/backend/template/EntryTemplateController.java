package com.example.backend.template;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.example.backend.ActivityEntry;

@RestController
@RequestMapping("/api/entry-templates")
public class EntryTemplateController {

    private final EntryTemplateService service;

    public EntryTemplateController(EntryTemplateService service) {
        this.service = service;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping
    public List<EntryTemplateDTO> list() {
        return service.list(getCurrentUserEmail()).stream().map(EntryTemplateDTO::from).toList();
    }

    @PostMapping
    public EntryTemplateDTO create(@RequestBody EntryTemplateRequest req) {
        return EntryTemplateDTO.from(service.create(req, getCurrentUserEmail()));
    }

    @PutMapping("/{id}")
    public EntryTemplateDTO update(@PathVariable Long id, @RequestBody EntryTemplateRequest req) {
        return EntryTemplateDTO.from(service.update(id, req, getCurrentUserEmail()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id, getCurrentUserEmail());
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/apply")
    public Map<String, Object> apply(@PathVariable Long id, @RequestParam(required = false) String date) {
        LocalDate day = date != null && !date.isBlank() ? LocalDate.parse(date) : null;
        ActivityEntry saved = service.addToDay(id, day, getCurrentUserEmail());
        return Map.of("activityId", saved.getId(), "entryDate", saved.getEntryDate().toString());
    }
}
