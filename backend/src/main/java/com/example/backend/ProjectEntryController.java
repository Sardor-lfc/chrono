package com.example.backend;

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

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "http://localhost:3000")
public class ProjectEntryController {

    // In-memory storage for project entries
    private final List<ProjectEntry> projectEntries = new ArrayList<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    @PostMapping
    public ResponseEntity<ProjectEntry> createProjectEntry(@RequestBody ProjectEntry entry) {
        System.out.println("Received project entry:");
        System.out.println("Start: " + entry.getStartTime());
        System.out.println("End: " + entry.getEndTime());
        System.out.println("Project: " + entry.getProject());
        System.out.println("Description: " + entry.getDescription());
        
        // Generate ID and save project entry
        entry.setId(idGenerator.getAndIncrement());
        projectEntries.add(entry);
        
        System.out.println("Project entry saved with ID: " + entry.getId());
        return ResponseEntity.ok(entry);
    }

    @GetMapping
    public ResponseEntity<List<ProjectEntry>> getAllProjectEntries() {
        System.out.println("Fetching all project entries. Count: " + projectEntries.size());
        return ResponseEntity.ok(projectEntries);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProjectEntry> updateProjectEntry(@PathVariable Long id, @RequestBody ProjectEntry updatedEntry) {
        System.out.println("Updating project entry with ID: " + id);
        
        for (int i = 0; i < projectEntries.size(); i++) {
            ProjectEntry entry = projectEntries.get(i);
            if (entry.getId().equals(id)) {
                updatedEntry.setId(id);
                projectEntries.set(i, updatedEntry);
                System.out.println("Project entry updated: " + updatedEntry.getProject());
                return ResponseEntity.ok(updatedEntry);
            }
        }
        
        System.out.println("Project entry not found with ID: " + id);
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteProjectEntry(@PathVariable Long id) {
        System.out.println("Deleting project entry with ID: " + id);
        
        boolean removed = projectEntries.removeIf(entry -> entry.getId().equals(id));
        
        if (removed) {
            System.out.println("Project entry deleted successfully");
            return ResponseEntity.ok("Project entry deleted successfully");
        } else {
            System.out.println("Project entry not found with ID: " + id);
            return ResponseEntity.notFound().build();
        }
    }
}
