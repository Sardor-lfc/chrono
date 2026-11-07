package com.example.backend;

import com.example.backend.exception.ResourceNotFoundException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class TaskEntryService {

    private static final String DEFAULT_STATUS = "In Progress";

    private final TaskEntryRepository repo;

    public TaskEntryService(TaskEntryRepository repo) {
        this.repo = repo;
    }

    public List<TaskEntry> list(String userEmail, String status, String project) {
        return repo.findTasksWithFilters(userEmail, status, project);
    }

    public TaskEntry create(TaskEntry task, String userEmail) {
        if (task.getStatus() == null || task.getStatus().isEmpty()) {
            task.setStatus(DEFAULT_STATUS);
        }
        task.setId(null);
        task.setUserEmail(userEmail);
        return repo.save(task);
    }

    public TaskEntry update(Long id, TaskEntry incoming, String userEmail) {
        TaskEntry existing = repo.findByIdAndUserEmail(id, userEmail)
            .orElseThrow(() -> new ResourceNotFoundException("Task", "id", id));

        incoming.setId(id);
        incoming.setUserEmail(userEmail);
        incoming.setCreatedAt(existing.getCreatedAt());
        incoming.setUpdatedAt(LocalDateTime.now());
        return repo.save(incoming);
    }

    public Optional<TaskEntry> changeStatus(Long id, String status, String userEmail) {
        return repo.findByIdAndUserEmail(id, userEmail).map(task -> {
            task.setStatus(status);
            return repo.save(task);
        });
    }

    public boolean delete(Long id, String userEmail) {
        if (!repo.existsByIdAndUserEmail(id, userEmail)) return false;
        repo.deleteById(id);
        return true;
    }
}
