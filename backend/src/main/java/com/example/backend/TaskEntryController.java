package com.example.backend;

import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;

@RestController
@RequestMapping("/api/tasks")
public class TaskEntryController {

    private final List<TaskEntryDTO> taskEntries = new ArrayList<>();

    @PostMapping
    public String createTaskEntry(@RequestBody TaskEntryDTO entry) {
        taskEntries.add(entry);
        return "Task entry received!";
    }

    @GetMapping
    public List<TaskEntryDTO> getTaskEntries() {
        return taskEntries;
    }
}
