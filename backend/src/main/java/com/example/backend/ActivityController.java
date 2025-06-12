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
@RequestMapping("/api/activities")
@CrossOrigin(origins = "http://localhost:3000") // allow requests from Next.js dev server
public class ActivityController {

    // In-memory storage for activities (in real app, you'd use a database)
    private final List<ActivityDTO> activities = new ArrayList<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    @PostMapping
    public ResponseEntity<ActivityDTO> createActivity(@RequestBody ActivityDTO activity) {
        System.out.println("Received activity:");
        System.out.println("Start Time: " + activity.getStartTime());
        System.out.println("End Time: " + activity.getEndTime());
        System.out.println("Category: " + activity.getCategory());

        // Generate ID and save activity
        activity.setId(idGenerator.getAndIncrement());
        activities.add(activity);
        
        System.out.println("Activity saved with ID: " + activity.getId());
        return ResponseEntity.ok(activity);
    }

    @GetMapping
    public ResponseEntity<List<ActivityDTO>> getAllActivities() {
        System.out.println("Fetching all activities. Count: " + activities.size());
        return ResponseEntity.ok(activities);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ActivityDTO> updateActivity(@PathVariable Long id, @RequestBody ActivityDTO updatedActivity) {
        System.out.println("Updating activity with ID: " + id);
        
        for (int i = 0; i < activities.size(); i++) {
            ActivityDTO activity = activities.get(i);
            if (activity.getId().equals(id)) {
                updatedActivity.setId(id);
                activities.set(i, updatedActivity);
                System.out.println("Activity updated: " + updatedActivity.getCategory());
                return ResponseEntity.ok(updatedActivity);
            }
        }
        
        System.out.println("Activity not found with ID: " + id);
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteActivity(@PathVariable Long id) {
        System.out.println("Deleting activity with ID: " + id);
        
        boolean removed = activities.removeIf(activity -> activity.getId().equals(id));
        
        if (removed) {
            System.out.println("Activity deleted successfully");
            return ResponseEntity.ok("Activity deleted successfully");
        } else {
            System.out.println("Activity not found with ID: " + id);
            return ResponseEntity.notFound().build();
        }
    }
}