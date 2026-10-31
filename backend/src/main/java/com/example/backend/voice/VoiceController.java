package com.example.backend.voice;

import com.example.backend.ActivityEntry;
import com.example.demo.service.RateLimitService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Bridges the voice page to the rest of the app. Transcription itself still
 * happens in the Python/Whisper service; this turns that text into a time entry
 * the user can confirm and save.
 */
@RestController
@RequestMapping("/api/voice")
public class VoiceController {

    private static final Logger log = LoggerFactory.getLogger(VoiceController.class);
    private final VoiceService voiceService;
    private final RateLimitService rateLimits;

    public VoiceController(VoiceService voiceService, RateLimitService rateLimits) {
        this.voiceService = voiceService;
        this.rateLimits = rateLimits;
    }

    @PostMapping("/interpret")
    public ResponseEntity<ParsedTimeEntry> interpret(@RequestBody VoiceParseRequest request, Authentication auth) {
        String email = auth.getName();
        log.info("Interpreting voice command for {}", email);
        rateLimits.enforceAiLimit(email);
        return ResponseEntity.ok(voiceService.interpret(email, request.getTranscript()));
    }

    @PostMapping("/log")
    public ResponseEntity<Map<String, Object>> log(@RequestBody ParsedTimeEntry entry, Authentication auth) {
        ActivityEntry saved = voiceService.save(auth.getName(), entry);
        return ResponseEntity.ok(Map.of("id", saved.getId(), "message", "Time entry saved"));
    }
}
