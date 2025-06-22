package com.example.backend;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
public class TaskEntryRepositoryTest {

    @Autowired
    private TaskEntryRepository repo;

    @Test
    void testFindByStatus() {

        TaskEntry task1 = new TaskEntry("Fix bug", 5.0, 8.0, "Project A", "Team A", "open", "Fix login issue");
        TaskEntry task2 = new TaskEntry("Write docs", 3.0, 4.0, "Project A", "Team B", "completed", "Write API docs");

        repo.save(task1);
        repo.save(task2);

        List<TaskEntry> openTasks = repo.findByStatus("open");

        assertEquals(1, openTasks.size());
        assertEquals("Fix bug", openTasks.get(0).getTaskName());
    }




    @Test
    void findByProject() {
        TaskEntry taskProject1 = new TaskEntry();
        taskProject1.setProject("Chrono");
        taskProject1.setTaskName("Fix bug");
        repo.save(taskProject1);
    
        List<TaskEntry> openProjects = repo.findByProject("Chrono");
    
        assertEquals(1, openProjects.size());  // Expect 1 task returned
        assertEquals("Fix bug", openProjects.get(0).getTaskName());
    }
    
     
}
