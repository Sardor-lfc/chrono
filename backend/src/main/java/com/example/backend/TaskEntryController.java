package com.example.backend;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/tasks")
@CrossOrigin(origins = "http://localhost:3000")
public class TaskEntryController {

    // In-memory storage for task entries
    private final List<TaskEntryDTO> taskEntries = new ArrayList<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    @PostMapping
    public ResponseEntity<TaskEntryDTO> createTaskEntry(@RequestBody TaskEntryDTO entry) {
        System.out.println("Received task entry:");
        System.out.println("Start: " + entry.getStartTime());
        System.out.println("End: " + entry.getEndTime());
        System.out.println("Task: " + entry.getTask());
        System.out.println("Description: " + entry.getDescription());
        
        // Generate ID and save task entry
        entry.setId(idGenerator.getAndIncrement());
        taskEntries.add(entry);
        
        System.out.println("Task entry saved with ID: " + entry.getId());
        return ResponseEntity.ok(entry);
    }

    @GetMapping
    public ResponseEntity<List<TaskEntryDTO>> getAllTaskEntries() {
        System.out.println("Fetching all task entries. Count: " + taskEntries.size());
        return ResponseEntity.ok(taskEntries);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskEntryDTO> updateTaskEntry(@PathVariable Long id, @RequestBody TaskEntryDTO updatedEntry) {
        System.out.println("Updating task entry with ID: " + id);
        
        for (int i = 0; i < taskEntries.size(); i++) {
            TaskEntryDTO entry = taskEntries.get(i);
            if (entry.getId().equals(id)) {
                updatedEntry.setId(id);
                taskEntries.set(i, updatedEntry);
                System.out.println("Task entry updated: " + updatedEntry.getTask());
                return ResponseEntity.ok(updatedEntry);
            }
        }
        
        System.out.println("Task entry not found with ID: " + id);
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteTaskEntry(@PathVariable Long id) {
        System.out.println("Deleting task entry with ID: " + id);
        
        boolean removed = taskEntries.removeIf(entry -> entry.getId().equals(id));
        
        if (removed) {
            System.out.println("Task entry deleted successfully");
            return ResponseEntity.ok("Task entry deleted successfully");
        } else {
            System.out.println("Task entry not found with ID: " + id);
            return ResponseEntity.notFound().build();
        }
    }
}
