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

    private static final String TEST_USER = "test@example.com";

    @Test
    void testFindByUserEmailAndStatus() {
        TaskEntry task1 = new TaskEntry("Fix bug", 5.0, 8.0, "Project A", "Team A", "open", "Fix login issue");
        task1.setUserEmail(TEST_USER);

        TaskEntry task2 = new TaskEntry("Write docs", 3.0, 4.0, "Project A", "Team B", "completed", "Write API docs");
        task2.setUserEmail(TEST_USER);

        repo.save(task1);
        repo.save(task2);

        List<TaskEntry> openTasks = repo.findByUserEmailAndStatus(TEST_USER, "open");

        assertEquals(1, openTasks.size());
        assertEquals("Fix bug", openTasks.get(0).getTaskName());
    }

    @Test
    void findByUserEmailAndProject() {
        TaskEntry taskProject1 = new TaskEntry();
        taskProject1.setProject("Chrono");
        taskProject1.setTaskName("Fix bug");
        taskProject1.setUserEmail(TEST_USER);
        repo.save(taskProject1);

        List<TaskEntry> openProjects = repo.findByUserEmailAndProject(TEST_USER, "Chrono");

        assertEquals(1, openProjects.size());
        assertEquals("Fix bug", openProjects.get(0).getTaskName());
    }

    @Test
    void testFindTasksWithFilters() {
        TaskEntry task1 = new TaskEntry("Task 1", 5.0, 8.0, "Project A", "Team A", "open", "Description");
        task1.setUserEmail(TEST_USER);

        TaskEntry task2 = new TaskEntry("Task 2", 3.0, 4.0, "Project B", "Team B", "completed", "Description");
        task2.setUserEmail(TEST_USER);

        TaskEntry task3 = new TaskEntry("Task 3", 2.0, 3.0, "Project A", "Team A", "completed", "Description");
        task3.setUserEmail(TEST_USER);

        repo.save(task1);
        repo.save(task2);
        repo.save(task3);

        List<TaskEntry> filtered = repo.findTasksWithFilters(TEST_USER, "completed", "Project A");
        assertEquals(1, filtered.size());
        assertEquals("Task 3", filtered.get(0).getTaskName());
    }

    @Test
    void testUserIsolation() {
        String otherUser = "other@example.com";

        TaskEntry myTask = new TaskEntry("My Task", 5.0, 8.0, "Project A", "Team A", "open", "Description");
        myTask.setUserEmail(TEST_USER);

        TaskEntry otherTask = new TaskEntry("Other Task", 3.0, 4.0, "Project A", "Team A", "open", "Description");
        otherTask.setUserEmail(otherUser);

        repo.save(myTask);
        repo.save(otherTask);

        List<TaskEntry> myTasks = repo.findByUserEmail(TEST_USER);
        assertEquals(1, myTasks.size());
        assertEquals("My Task", myTasks.get(0).getTaskName());
    }
}
