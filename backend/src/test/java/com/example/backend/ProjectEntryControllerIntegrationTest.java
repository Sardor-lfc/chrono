package com.example.backend;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import java.util.List;

import com.fasterxml.jackson.databind.ObjectMapper;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;

import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
public class ProjectEntryControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ProjectEntryRepository projectEntryRepository;

    @Autowired
    private ObjectMapper objectMapper;

    @BeforeEach
    void cleanDatabase() {
        projectEntryRepository.deleteAll();
    }

    @Test
    void testCreateAndGetProjectEntry() throws Exception {
        ProjectDTO projectDTO = new ProjectDTO();
        projectDTO.setName("Test Project");
        projectDTO.setBudgetHours(100);
        projectDTO.setClient("Test Client");
        projectDTO.setTasks(List.of("task1", "task2"));
        projectDTO.setHourlyRate(50.0);
        projectDTO.setTeam("Team A");

        String jsonRequest = objectMapper.writeValueAsString(projectDTO);

        String response = mockMvc.perform(post("/api/projects")
                .contentType(MediaType.APPLICATION_JSON)
                .content(jsonRequest))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").exists())
            .andExpect(jsonPath("$.name").value("Test Project"))
            .andReturn().getResponse().getContentAsString();

        ProjectDTO createdProject = objectMapper.readValue(response, ProjectDTO.class);
        Long createdId = createdProject.getId();

        mockMvc.perform(get("/api/projects"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].id").value(createdId))
            .andExpect(jsonPath("$[0].name").value("Test Project"));

        mockMvc.perform(get("/api/projects")
                .param("client", "Test Client"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$[0].client").value("Test Client"));
    }
}
