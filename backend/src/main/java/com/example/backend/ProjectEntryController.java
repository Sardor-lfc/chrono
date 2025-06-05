package com.example.backend;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "http://localhost:3000")
public class ProjectEntryController {

    @PostMapping
    public ResponseEntity<String> receiveProjectEntry(@RequestBody ProjectEntry entry) {
        System.out.println("Received project entry:");
        System.out.println("Start: " + entry.getStartTime());
        System.out.println("End: " + entry.getStartTime());
        System.out.println("Project: " + entry.getProject());
        System.out.println("Description: " + entry.getDescription());
        return ResponseEntity.ok("Project entry received successfully!");
    }
}
