package com.example.backend.copilot;

import com.example.demo.service.RateLimitService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/copilot")
public class CopilotController {

    private static final Logger log = LoggerFactory.getLogger(CopilotController.class);
    private final CopilotService copilotService;
    private final RateLimitService rateLimits;

    public CopilotController(CopilotService copilotService, RateLimitService rateLimits) {
        this.copilotService = copilotService;
        this.rateLimits = rateLimits;
    }

    @PostMapping("/chat")
    public ResponseEntity<CopilotChatResponse> chat(@RequestBody CopilotChatRequest request,
                                                     Authentication auth) {
        String email = auth.getName();
        log.info("Chat request from {}", email);
        rateLimits.enforceAiLimit(email);

        try {
            CopilotChatResponse response = copilotService.chat(email, request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Chat failed for {}", email, e);
            // don't send the raw message back, it can leak OpenAI details
            CopilotChatResponse err = new CopilotChatResponse();
            err.setError("Something went wrong handling that request. Please try again.");
            return ResponseEntity.internalServerError().body(err);
        }
    }

    @GetMapping("/conversations")
    public ResponseEntity<List<CopilotConversationDTO>> getConversations(Authentication auth) {
        String email = auth.getName();
        return ResponseEntity.ok(copilotService.getConversations(email));
    }

    @GetMapping("/conversations/{id}")
    public ResponseEntity<CopilotConversationDTO> getConversation(@PathVariable Long id, Authentication auth) {
        return ResponseEntity.ok(copilotService.getConversation(id, auth.getName()));
    }

    @DeleteMapping("/conversations/{id}")
    public ResponseEntity<Void> deleteConversation(@PathVariable Long id, Authentication auth) {
        copilotService.deleteConversation(id, auth.getName());
        return ResponseEntity.noContent().build();
    }
}
