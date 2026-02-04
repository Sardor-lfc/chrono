package com.example.backend.copilot;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/copilot")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class CopilotController {

    private static final Logger log = LoggerFactory.getLogger(CopilotController.class);
    private final CopilotService copilotService;

    public CopilotController(CopilotService copilotService) {
        this.copilotService = copilotService;
    }

    @PostMapping("/chat")
    public ResponseEntity<CopilotChatResponse> chat(@RequestBody CopilotChatRequest request,
                                                     Authentication auth) {
        String email = auth.getName();
        log.info("Chat request from {}", email);

        try {
            CopilotChatResponse response = copilotService.chat(email, request);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            log.error("Chat failed for {}", email, e);
            CopilotChatResponse err = new CopilotChatResponse();
            err.setError(e.getMessage());
            return ResponseEntity.internalServerError().body(err);
        }
    }

    @GetMapping("/conversations")
    public ResponseEntity<List<CopilotConversationDTO>> getConversations(Authentication auth) {
        String email = auth.getName();
        return ResponseEntity.ok(copilotService.getConversations(email));
    }

    @GetMapping("/conversations/{id}")
    public ResponseEntity<CopilotConversationDTO> getConversation(@PathVariable Long id) {
        return ResponseEntity.ok(copilotService.getConversation(id));
    }

    @DeleteMapping("/conversations/{id}")
    public ResponseEntity<Void> deleteConversation(@PathVariable Long id) {
        copilotService.deleteConversation(id);
        return ResponseEntity.noContent().build();
    }
}
