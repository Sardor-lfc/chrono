package com.example.backend.share;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/share-links")
public class ShareLinkController {

    private final ShareLinkService service;

    public ShareLinkController(ShareLinkService service) {
        this.service = service;
    }

    public record LinkView(Long id, String clientName, String url, LocalDateTime createdAt, LocalDateTime lastViewedAt) {
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping
    public ResponseEntity<List<LinkView>> list() {
        return ResponseEntity.ok(service.list(getCurrentUserEmail()).stream().map(this::view).toList());
    }

    @PostMapping
    public ResponseEntity<LinkView> create(@RequestBody Map<String, String> body) {
        return ResponseEntity.ok(view(service.linkFor(getCurrentUserEmail(), body.get("clientName"))));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> revoke(@PathVariable Long id) {
        service.revoke(id, getCurrentUserEmail());
        return ResponseEntity.noContent().build();
    }

    private LinkView view(ClientShareLink link) {
        return new LinkView(link.getId(), link.getClientName(), service.urlFor(link), link.getCreatedAt(), link.getLastViewedAt());
    }
}
