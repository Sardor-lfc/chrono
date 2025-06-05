package com.example.backend;

import java.util.UUID;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/sessions")
@CrossOrigin(origins = "http://localhost:3000") // your React frontend origin
public class SessionController {

    @PostMapping
    public ResponseEntity<Session> createSession(@RequestBody Session session) {
        session.setId(UUID.randomUUID().toString()); // Mock ID
        return ResponseEntity.ok(session);
    }
}
