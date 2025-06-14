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
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;
import java.util.stream.Collectors;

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
        System.out.println("Name: " + entry.getName());
        System.out.println("Budget Hours: " + entry.getBudgetHours());
        System.out.println("Client: " + entry.getClient());
        System.out.println("Tasks: " + entry.getTasks());
        System.out.println("Hourly Rate: " + entry.getHourlyRate());
        System.out.println("Team: " + entry.getTeam());
        
        // Generate ID and save project entry
        entry.setId(idGenerator.getAndIncrement());
        entry.setLastActivity(LocalDateTime.now().toString());
        projectEntries.add(entry);
        
        System.out.println("Project entry saved with ID: " + entry.getId());
        return ResponseEntity.ok(entry);
    }

    @GetMapping
    public ResponseEntity<List<ProjectEntry>> getAllProjectEntries(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String client) {
        
        List<ProjectEntry> filteredProjects = projectEntries;
        
        // Filter by status if provided
        if (status != null && !status.isEmpty()) {
            filteredProjects = filteredProjects.stream()
                    .filter(project -> status.equals(project.getStatus()))
                    .collect(Collectors.toList());
        }
        
        // Filter by client if provided
        if (client != null && !client.isEmpty()) {
            filteredProjects = filteredProjects.stream()
                    .filter(project -> client.equals(project.getClient()))
                    .collect(Collectors.toList());
        }
        
        System.out.println("Fetching filtered project entries. Count: " + filteredProjects.size());
        return ResponseEntity.ok(filteredProjects);
    }

    @GetMapping("/clients")
    public ResponseEntity<List<String>> getAllClients() {
        List<String> clients = projectEntries.stream()
                .map(ProjectEntry::getClient)
                .filter(client -> client != null && !client.isEmpty())
                .distinct()
                .collect(Collectors.toList());
        
        System.out.println("Fetching unique clients. Count: " + clients.size());
        return ResponseEntity.ok(clients);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ProjectEntry> updateProjectEntry(@PathVariable Long id, @RequestBody ProjectEntry updatedEntry) {
        System.out.println("Updating project entry with ID: " + id);
        
        for (int i = 0; i < projectEntries.size(); i++) {
            ProjectEntry entry = projectEntries.get(i);
            if (entry.getId().equals(id)) {
                updatedEntry.setId(id);
                updatedEntry.setUpdatedAt(LocalDateTime.now());
                updatedEntry.setLastActivity(LocalDateTime.now().toString());
                projectEntries.set(i, updatedEntry);
                System.out.println("Project entry updated: " + updatedEntry.getName());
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
