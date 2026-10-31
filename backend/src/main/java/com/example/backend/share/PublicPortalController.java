package com.example.backend.share;

import java.util.Map;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.backend.share.ClientPortalService.PortalTimesheet;
import com.example.backend.share.ClientPortalService.PortalView;
import com.example.demo.service.RateLimitService;
import com.example.demo.util.ClientIpResolver;

@RestController
@RequestMapping("/api/public/portal/{token}")
public class PublicPortalController {

    private final ClientPortalService service;
    private final RateLimitService rateLimits;
    private final ClientIpResolver ipResolver;

    public PublicPortalController(ClientPortalService service, RateLimitService rateLimits, ClientIpResolver ipResolver) {
        this.service = service;
        this.rateLimits = rateLimits;
        this.ipResolver = ipResolver;
    }

    private void limit(HttpServletRequest request) {
        rateLimits.enforcePortalLimit(ipResolver.resolve(request));
    }

    public record DecisionRequest(String name, String note) {
    }

    public record CommentRequest(String name, String content) {
    }

    @GetMapping
    public ResponseEntity<PortalView> view(@PathVariable String token, HttpServletRequest request) {
        limit(request);
        return ResponseEntity.ok(service.view(token));
    }

    @PostMapping("/timesheets/{id}/approve")
    public ResponseEntity<PortalTimesheet> approve(@PathVariable String token, @PathVariable Long id,
                                                   @RequestBody(required = false) DecisionRequest body,
                                                   HttpServletRequest request) {
        limit(request);
        DecisionRequest req = body == null ? new DecisionRequest(null, null) : body;
        return ResponseEntity.ok(service.decide(token, id, true, req.name(), req.note()));
    }

    @PostMapping("/timesheets/{id}/reject")
    public ResponseEntity<PortalTimesheet> reject(@PathVariable String token, @PathVariable Long id,
                                                  @RequestBody(required = false) DecisionRequest body,
                                                  HttpServletRequest request) {
        limit(request);
        DecisionRequest req = body == null ? new DecisionRequest(null, null) : body;
        return ResponseEntity.ok(service.decide(token, id, false, req.name(), req.note()));
    }

    @PostMapping("/timesheets/{id}/comments")
    public ResponseEntity<PortalTimesheet> comment(@PathVariable String token, @PathVariable Long id,
                                                   @RequestBody CommentRequest body,
                                                   HttpServletRequest request) {
        limit(request);
        return ResponseEntity.ok(service.comment(token, id, body.name(), body.content()));
    }

    @PostMapping("/invoices/{id}/pay")
    public ResponseEntity<Map<String, String>> pay(@PathVariable String token, @PathVariable Long id,
                                                   HttpServletRequest request) {
        limit(request);
        return ResponseEntity.ok(Map.of("url", service.startPayment(token, id)));
    }
}
