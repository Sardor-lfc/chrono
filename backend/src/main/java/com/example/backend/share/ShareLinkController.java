package com.example.backend.share;

import com.example.demo.config.CurrentUser;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/share-links")
public class ShareLinkController {

    private final ShareLinkService service;
    private final CurrentUser currentUser;

    public ShareLinkController(ShareLinkService service, CurrentUser currentUser) {
        this.service = service;
        this.currentUser = currentUser;
    }

    public record LinkView(Long id, String clientName, String url, LocalDateTime createdAt, LocalDateTime lastViewedAt) {
    }

    @GetMapping
    public ResponseEntity<List<LinkView>> list() {
        return ResponseEntity.ok(service.list(currentUser.email()).stream().map(this::view).toList());
    }

    @PostMapping
    public ResponseEntity<LinkView> create(@RequestBody Map<String, String> body) {
        return ResponseEntity.ok(view(service.linkFor(currentUser.email(), body.get("clientName"))));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> revoke(@PathVariable Long id) {
        service.revoke(id, currentUser.email());
        return ResponseEntity.noContent().build();
    }

    private LinkView view(ClientShareLink link) {
        return new LinkView(link.getId(), link.getClientName(), service.urlFor(link), link.getCreatedAt(), link.getLastViewedAt());
    }
}
