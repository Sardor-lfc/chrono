package com.example.backend;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/sessions")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}") // your React frontend origin
public class SessionController {

    @Autowired
    private SessionRepository sessionRepository;

    @PostMapping
    public ResponseEntity<Session> createSession(@RequestBody Session session) {
        System.out.println("Received session:");
        System.out.println("Start: " + session.getStartTime());
        System.out.println("End: " + session.getEndTime());
        System.out.println("Type: " + session.getType());
        
        // Set timestamps
        session.setCreatedAt(LocalDateTime.now());
        session.setUpdatedAt(LocalDateTime.now());
        
        // Save session to database
        Session savedSession = sessionRepository.save(session);
        
        System.out.println("Session saved with ID: " + savedSession.getId() + " at: " + savedSession.getCreatedAt());
        return ResponseEntity.ok(savedSession);
    }

    @GetMapping
    public ResponseEntity<List<Session>> getAllSessions() {
        List<Session> sessions = sessionRepository.findAll();
        System.out.println("Fetching all sessions. Count: " + sessions.size());
        return ResponseEntity.ok(sessions);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Session> updateSession(@PathVariable Long id, @RequestBody Session updatedSession) {
        System.out.println("Updating session with ID: " + id);
        
        return sessionRepository.findById(id)
            .map(existingSession -> {
                // Preserve createdAt timestamp
                updatedSession.setCreatedAt(existingSession.getCreatedAt());
                // Set updatedAt timestamp
                updatedSession.setUpdatedAt(LocalDateTime.now());
                updatedSession.setId(id);
                
                Session savedSession = sessionRepository.save(updatedSession);
                System.out.println("Session updated: " + savedSession.getType() + " at: " + savedSession.getUpdatedAt());
                return ResponseEntity.ok(savedSession);
            })
            .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteSession(@PathVariable Long id) {
        System.out.println("Deleting session with ID: " + id);
        
        if (sessionRepository.existsById(id)) {
            sessionRepository.deleteById(id);
            System.out.println("Session deleted successfully");
            return ResponseEntity.ok("Session deleted successfully");
        } else {
            System.out.println("Session not found with ID: " + id);
            return ResponseEntity.notFound().build();
        }
    }
}
