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
        System.out.println("Task Name: " + entry.getTaskName());
        System.out.println("Hours to Spend: " + entry.getHoursToSpend());
        System.out.println("Budget Hours: " + entry.getBudgetHours());
        System.out.println("Project: " + entry.getProject());
        System.out.println("Team: " + entry.getTeam());
        System.out.println("Status: " + entry.getStatus());
        System.out.println("Description: " + entry.getDescription());
        
        // Set default status if not provided
        if (entry.getStatus() == null || entry.getStatus().isEmpty()) {
            entry.setStatus("In Progress");
        }
        
        // Generate ID and save task entry
        entry.setId(idGenerator.getAndIncrement());
        taskEntries.add(entry);
        
        System.out.println("Task entry saved with ID: " + entry.getId());
        return ResponseEntity.ok(entry);
    }

    @GetMapping
    public ResponseEntity<List<TaskEntryDTO>> getAllTaskEntries(
            @RequestParam(required = false) String status,
            @RequestParam(required = false) String project) {
        System.out.println("Fetching task entries. Count: " + taskEntries.size());
        
        List<TaskEntryDTO> filteredTasks = taskEntries;
        
        if (status != null && !status.isEmpty() && !status.equals("All")) {
            filteredTasks = filteredTasks.stream()
                    .filter(task -> status.equals(task.getStatus()))
                    .collect(java.util.stream.Collectors.toList());
        }
        
        if (project != null && !project.isEmpty() && !project.equals("All")) {
            filteredTasks = filteredTasks.stream()
                    .filter(task -> project.equals(task.getProject()))
                    .collect(java.util.stream.Collectors.toList());
        }
        
        System.out.println("Returning " + filteredTasks.size() + " filtered tasks");
        return ResponseEntity.ok(filteredTasks);
    }

    @PutMapping("/{id}")
    public ResponseEntity<TaskEntryDTO> updateTaskEntry(@PathVariable Long id, @RequestBody TaskEntryDTO updatedEntry) {
        System.out.println("Updating task entry with ID: " + id);
        
        for (int i = 0; i < taskEntries.size(); i++) {
            TaskEntryDTO entry = taskEntries.get(i);
            if (entry.getId().equals(id)) {
                updatedEntry.setId(id);
                taskEntries.set(i, updatedEntry);
                System.out.println("Task entry updated: " + updatedEntry.getTaskName());
                return ResponseEntity.ok(updatedEntry);
            }
        }
        
        System.out.println("Task entry not found with ID: " + id);
        return ResponseEntity.notFound().build();
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<TaskEntryDTO> updateTaskStatus(@PathVariable Long id, @RequestParam String status) {
        System.out.println("Updating task status for ID: " + id + " to: " + status);
        
        for (TaskEntryDTO entry : taskEntries) {
            if (entry.getId().equals(id)) {
                entry.setStatus(status);
                System.out.println("Task status updated successfully");
                return ResponseEntity.ok(entry);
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
