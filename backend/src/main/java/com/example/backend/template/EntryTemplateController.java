package com.example.backend.template;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.backend.ActivityEntry;
import com.example.demo.config.CurrentUser;

@RestController
@RequestMapping("/api/entry-templates")
public class EntryTemplateController {

    private final EntryTemplateService service;
    private final CurrentUser currentUser;

    public EntryTemplateController(EntryTemplateService service, CurrentUser currentUser) {
        this.service = service;
        this.currentUser = currentUser;
    }

    @GetMapping
    public List<EntryTemplateDTO> list() {
        return service.list(currentUser.email()).stream().map(EntryTemplateDTO::from).toList();
    }

    @PostMapping
    public EntryTemplateDTO create(@RequestBody EntryTemplateRequest req) {
        return EntryTemplateDTO.from(service.create(req, currentUser.email()));
    }

    @PutMapping("/{id}")
    public EntryTemplateDTO update(@PathVariable Long id, @RequestBody EntryTemplateRequest req) {
        return EntryTemplateDTO.from(service.update(id, req, currentUser.email()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id, currentUser.email());
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{id}/apply")
    public Map<String, Object> apply(@PathVariable Long id, @RequestParam(required = false) String date) {
        LocalDate day = date != null && !date.isBlank() ? LocalDate.parse(date) : null;
        ActivityEntry saved = service.addToDay(id, day, currentUser.email());
        return Map.of("activityId", saved.getId(), "entryDate", saved.getEntryDate().toString());
    }
}
