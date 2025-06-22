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

    @Test
    void testFindByClient() {
        // Step 3: Create and save test data
        ProjectEntry entry1 = new ProjectEntry("Project A", 100, "ClientX", "Task1", 50.0, "Team Alpha");
        ProjectEntry entry2 = new ProjectEntry("Project B", 80, "ClientY", "Task2", 60.0, "Team Beta");

        repository.save(entry1);
        repository.save(entry2);

        // Step 4: Use the method you want to test
        List<ProjectEntry> results = repository.findByClient("ClientX");

        // Step 5: Check the results
        assertEquals(1, results.size());
        assertEquals("Project A", results.get(0).getName());
    }
    @Test
    void testFindByStatus() {
        ProjectEntry entry1 = new ProjectEntry("Project A", 100, "ClientX", "Task1", 50.0, "Team Alpha");
        entry1.setStatus("in-progress");
    
        ProjectEntry entry2 = new ProjectEntry("Project B", 80, "ClientY", "Task2", 60.0, "Team Beta");
        entry2.setStatus("completed");
    
        repository.save(entry1);
        repository.save(entry2);
    
        List<ProjectEntry> results = repository.findByStatus("completed");
    
        assertEquals(1, results.size());
        assertEquals("Project B", results.get(0).getName());
    }
    @Test
    void findByStatusAndClient(){
        ProjectEntry entry1= new ProjectEntry("Project A", 100, "", "Task1", 50.0, "Team Alpha");
        entry1.setStatus("completed");
        entry1.setClient("ClientX");

        ProjectEntry entry2= new ProjectEntry("Project B", 80, "", "Task2", 40.0, "Team Beta");
        entry2.setStatus("in-progress");
        entry2.setClient("ClientB");

        repository.save(entry1);
        repository.save(entry2);

        List<ProjectEntry> results=repository.findByStatusAndClient("completed","ClientX");
        assertEquals(1, results.size());
        assertEquals("Project A", results.get(0).getName());

       
    }
    
} 