package com.example.backend;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
public class ProjectEntryRepositoryTest {

    @Autowired
    private ProjectEntryRepository repository;

    private static final String TEST_USER = "test@example.com";

    @Test
    void testFindByUserEmailWithFilters_ByClient() {
        ProjectEntry entry1 = new ProjectEntry("Project A", 100, "ClientX", "Task1", 50.0, "Team Alpha");
        entry1.setUserEmail(TEST_USER);

        ProjectEntry entry2 = new ProjectEntry("Project B", 80, "ClientY", "Task2", 60.0, "Team Beta");
        entry2.setUserEmail(TEST_USER);

        repository.save(entry1);
        repository.save(entry2);

        List<ProjectEntry> results = repository.findByUserEmailWithFilters(TEST_USER, null, "ClientX");

        assertEquals(1, results.size());
        assertEquals("Project A", results.get(0).getName());
    }

    @Test
    void testFindByUserEmailWithFilters_ByStatus() {
        ProjectEntry entry1 = new ProjectEntry("Project A", 100, "ClientX", "Task1", 50.0, "Team Alpha");
        entry1.setStatus("in-progress");
        entry1.setUserEmail(TEST_USER);

        ProjectEntry entry2 = new ProjectEntry("Project B", 80, "ClientY", "Task2", 60.0, "Team Beta");
        entry2.setStatus("completed");
        entry2.setUserEmail(TEST_USER);

        repository.save(entry1);
        repository.save(entry2);

        List<ProjectEntry> results = repository.findByUserEmailWithFilters(TEST_USER, "completed", null);

        assertEquals(1, results.size());
        assertEquals("Project B", results.get(0).getName());
    }

    @Test
    void testFindByUserEmailWithFilters_ByStatusAndClient() {
        ProjectEntry entry1 = new ProjectEntry("Project A", 100, "", "Task1", 50.0, "Team Alpha");
        entry1.setStatus("completed");
        entry1.setClient("ClientX");
        entry1.setUserEmail(TEST_USER);

        ProjectEntry entry2 = new ProjectEntry("Project B", 80, "", "Task2", 40.0, "Team Beta");
        entry2.setStatus("in-progress");
        entry2.setClient("ClientB");
        entry2.setUserEmail(TEST_USER);

        repository.save(entry1);
        repository.save(entry2);

        List<ProjectEntry> results = repository.findByUserEmailWithFilters(TEST_USER, "completed", "ClientX");
        assertEquals(1, results.size());
        assertEquals("Project A", results.get(0).getName());
    }

    @Test
    void testUserIsolation() {
        String otherUser = "other@example.com";

        ProjectEntry myProject = new ProjectEntry("My Project", 100, "Client", "Task", 50.0, "Team");
        myProject.setUserEmail(TEST_USER);

        ProjectEntry otherProject = new ProjectEntry("Other Project", 80, "Client", "Task", 40.0, "Team");
        otherProject.setUserEmail(otherUser);

        repository.save(myProject);
        repository.save(otherProject);

        List<ProjectEntry> myProjects = repository.findByUserEmailWithFilters(TEST_USER, null, null);
        assertEquals(1, myProjects.size());
        assertEquals("My Project", myProjects.get(0).getName());
    }
}
