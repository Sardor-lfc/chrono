package com.example.backend;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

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
@CrossOrigin(origins = "http://localhost:3000") // your React frontend origin
public class SessionController {

    // In-memory storage for sessions
    private final List<Session> sessions = new ArrayList<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    @PostMapping
    public ResponseEntity<Session> createSession(@RequestBody Session session) {
        System.out.println("Received session:");
        System.out.println("Start: " + session.getStartTime());
        System.out.println("End: " + session.getEndTime());
        System.out.println("Type: " + session.getType());
        
        // Generate ID and save session
        session.setId(idGenerator.getAndIncrement());
        sessions.add(session);
        
        System.out.println("Session saved with ID: " + session.getId());
        return ResponseEntity.ok(session);
    }

    @GetMapping
    public ResponseEntity<List<Session>> getAllSessions() {
        System.out.println("Fetching all sessions. Count: " + sessions.size());
        return ResponseEntity.ok(sessions);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Session> updateSession(@PathVariable Long id, @RequestBody Session updatedSession) {
        System.out.println("Updating session with ID: " + id);
        
        for (int i = 0; i < sessions.size(); i++) {
            Session session = sessions.get(i);
            if (session.getId().equals(id)) {
                updatedSession.setId(id);
                sessions.set(i, updatedSession);
                System.out.println("Session updated: " + updatedSession.getType());
                return ResponseEntity.ok(updatedSession);
            }
        }
        
        System.out.println("Session not found with ID: " + id);
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteSession(@PathVariable Long id) {
        System.out.println("Deleting session with ID: " + id);
        
        boolean removed = sessions.removeIf(session -> session.getId().equals(id));
        
        if (removed) {
            System.out.println("Session deleted successfully");
            return ResponseEntity.ok("Session deleted successfully");
        } else {
            System.out.println("Session not found with ID: " + id);
            return ResponseEntity.notFound().build();
        }
    }
}
