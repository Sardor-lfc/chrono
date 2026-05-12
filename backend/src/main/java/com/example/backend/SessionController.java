package com.example.backend;

import java.time.LocalDateTime;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.exception.ResourceNotFoundException;

@RestController
@RequestMapping("/api/sessions")
public class SessionController {

    private static final Logger logger = LoggerFactory.getLogger(SessionController.class);
    private final SessionRepository sessionRepository;

    public SessionController(SessionRepository sessionRepository) {
        this.sessionRepository = sessionRepository;
    }

    private String currentUser() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @PostMapping
    public ResponseEntity<Session> createSession(@RequestBody Session session) {
        String email = currentUser();
        session.setId(null);
        session.setUserEmail(email);
        session.setCreatedAt(LocalDateTime.now());
        session.setUpdatedAt(LocalDateTime.now());

        Session saved = sessionRepository.save(session);
        logger.info("Session {} created for {}", saved.getId(), email);
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public ResponseEntity<List<Session>> getAllSessions() {
        List<Session> sessions = sessionRepository.findByUserEmail(currentUser());
        return ResponseEntity.ok(sessions);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Session> updateSession(@PathVariable Long id, @RequestBody Session updated) {
        String email = currentUser();
        Session existing = sessionRepository.findByIdAndUserEmail(id, email)
            .orElseThrow(() -> new ResourceNotFoundException("Session", "id", id));

        updated.setId(existing.getId());
        updated.setUserEmail(email);
        updated.setCreatedAt(existing.getCreatedAt());
        updated.setUpdatedAt(LocalDateTime.now());

        return ResponseEntity.ok(sessionRepository.save(updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteSession(@PathVariable Long id) {
        String email = currentUser();
        if (!sessionRepository.existsByIdAndUserEmail(id, email)) {
            throw new ResourceNotFoundException("Session", "id", id);
        }
        sessionRepository.deleteById(id);
        return ResponseEntity.ok("Session deleted");
    }
}
