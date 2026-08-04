package com.example.backend.planning;

import com.example.backend.ProjectEntry;
import com.example.backend.ProjectEntryRepository;
import com.example.backend.planning.dto.CreatePlanningTaskRequest;
import com.example.backend.planning.dto.PlanningTaskDTO;
import com.example.backend.planning.dto.UpdatePlanningTaskRequest;
import com.example.backend.planning.exception.PlanningTaskException;
import com.example.backend.planning.repository.PlanningTaskRepository;
import com.example.backend.planning.repository.TaskDependencyRepository;
import com.example.backend.planning.service.PlanningTaskMapper;
import com.example.backend.planning.service.PlanningTaskService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class PlanningTaskServiceTest {

    @Mock
    private PlanningTaskRepository taskRepository;

    @Mock
    private TaskDependencyRepository dependencyRepository;

    @Mock
    private ProjectEntryRepository projectRepository;

    // the mapper only reads through these same repositories, so a real one keeps the DTO
    // assertions below meaningful instead of asserting against a null-returning mock
    private PlanningTaskService taskService;

    private static final String TEST_USER = "test@example.com";
    private ProjectEntry testProject;
    private PlanningTask testTask;

    @BeforeEach
    void setUp() {
        PlanningTaskMapper mapper = new PlanningTaskMapper(taskRepository, dependencyRepository, projectRepository);
        taskService = new PlanningTaskService(taskRepository, dependencyRepository, projectRepository, mapper);

        testProject = new ProjectEntry();
        testProject.setId(1L);
        testProject.setName("Test Project");
        testProject.setUserEmail(TEST_USER);

        testTask = new PlanningTask(1L, "Test Task");
        testTask.setId(1L);
        testTask.setStatus(TaskStatus.TODO);
        testTask.setOrderIndex(0);
        testTask.setUserEmail(TEST_USER);
    }

    @Test
    void createTask_Success() {
        CreatePlanningTaskRequest request = new CreatePlanningTaskRequest();
        request.setProjectId(1L);
        request.setTitle("New Task");
        request.setEstimatedHours(8.0);

        when(projectRepository.existsByIdAndUserEmail(1L, TEST_USER)).thenReturn(true);
        when(taskRepository.findMaxOrderIndexByProjectIdAndParentNull(1L)).thenReturn(0);
        when(taskRepository.save(any(PlanningTask.class))).thenAnswer(invocation -> {
            PlanningTask task = invocation.getArgument(0);
            task.setId(2L);
            return task;
        });
        when(dependencyRepository.findDependsOnIdsByTaskId(any())).thenReturn(new ArrayList<>());
        when(dependencyRepository.findDependentIdsByTaskId(any())).thenReturn(new ArrayList<>());
        when(taskRepository.existsByParentTaskId(any())).thenReturn(false);

        PlanningTaskDTO result = taskService.createTask(TEST_USER, request);

        assertNotNull(result);
        assertEquals("New Task", result.getTitle());
        assertEquals(8.0, result.getEstimatedHours());
        verify(taskRepository).save(any(PlanningTask.class));
    }

    @Test
    void createTask_ProjectNotFound() {
        CreatePlanningTaskRequest request = new CreatePlanningTaskRequest();
        request.setProjectId(999L);
        request.setTitle("New Task");

        when(projectRepository.existsByIdAndUserEmail(999L, TEST_USER)).thenReturn(false);

        PlanningTaskException exception = assertThrows(
                PlanningTaskException.class,
                () -> taskService.createTask(TEST_USER, request)
        );
        assertEquals(PlanningTaskException.ErrorCode.PROJECT_NOT_FOUND, exception.getErrorCode());
    }

    @Test
    void createTask_WithParent_Success() {
        PlanningTask parentTask = new PlanningTask(1L, "Parent Task");
        parentTask.setId(1L);
        parentTask.setProjectId(1L);
        parentTask.setUserEmail(TEST_USER);

        CreatePlanningTaskRequest request = new CreatePlanningTaskRequest();
        request.setProjectId(1L);
        request.setParentTaskId(1L);
        request.setTitle("Child Task");

        when(projectRepository.existsByIdAndUserEmail(1L, TEST_USER)).thenReturn(true);
        when(taskRepository.findByIdAndUserEmail(1L, TEST_USER)).thenReturn(Optional.of(parentTask));
        when(taskRepository.findMaxOrderIndexByParentTaskId(1L)).thenReturn(0);
        when(taskRepository.save(any(PlanningTask.class))).thenAnswer(invocation -> {
            PlanningTask task = invocation.getArgument(0);
            task.setId(2L);
            return task;
        });
        when(dependencyRepository.findDependsOnIdsByTaskId(any())).thenReturn(new ArrayList<>());
        when(dependencyRepository.findDependentIdsByTaskId(any())).thenReturn(new ArrayList<>());
        when(taskRepository.existsByParentTaskId(any())).thenReturn(false);

        PlanningTaskDTO result = taskService.createTask(TEST_USER, request);

        assertNotNull(result);
        assertEquals("Child Task", result.getTitle());
        assertEquals(1L, result.getParentTaskId());
    }

    @Test
    void createTask_ParentInDifferentProject_Fails() {
        PlanningTask parentTask = new PlanningTask(2L, "Parent Task");
        parentTask.setId(1L);
        parentTask.setProjectId(2L);
        parentTask.setUserEmail(TEST_USER);

        CreatePlanningTaskRequest request = new CreatePlanningTaskRequest();
        request.setProjectId(1L);
        request.setParentTaskId(1L);
        request.setTitle("Child Task");

        when(projectRepository.existsByIdAndUserEmail(1L, TEST_USER)).thenReturn(true);
        when(taskRepository.findByIdAndUserEmail(1L, TEST_USER)).thenReturn(Optional.of(parentTask));

        PlanningTaskException exception = assertThrows(
                PlanningTaskException.class,
                () -> taskService.createTask(TEST_USER, request)
        );
        assertEquals(PlanningTaskException.ErrorCode.INVALID_PARENT, exception.getErrorCode());
    }

    @Test
    void addDependency_Success() {
        PlanningTask task1 = new PlanningTask(1L, "Task 1");
        task1.setId(1L);
        task1.setProjectId(1L);
        task1.setUserEmail(TEST_USER);

        PlanningTask task2 = new PlanningTask(1L, "Task 2");
        task2.setId(2L);
        task2.setProjectId(1L);
        task2.setUserEmail(TEST_USER);

        when(taskRepository.findByIdAndUserEmail(1L, TEST_USER)).thenReturn(Optional.of(task1));
        when(taskRepository.findByIdAndUserEmail(2L, TEST_USER)).thenReturn(Optional.of(task2));
        when(taskRepository.findById(1L)).thenReturn(Optional.of(task1));
        when(taskRepository.findById(2L)).thenReturn(Optional.of(task2));
        when(dependencyRepository.existsByDependentTaskIdAndDependsOnTaskId(1L, 2L)).thenReturn(false);
        when(dependencyRepository.findDependsOnIdsByTaskId(2L)).thenReturn(new ArrayList<>());
        when(dependencyRepository.save(any(TaskDependency.class))).thenReturn(new TaskDependency());

        assertDoesNotThrow(() -> taskService.addDependency(TEST_USER, 1L, 2L));
        verify(dependencyRepository).save(any(TaskDependency.class));
    }

    @Test
    void addDependency_SelfDependency_Fails() {
        when(taskRepository.findByIdAndUserEmail(1L, TEST_USER)).thenReturn(Optional.of(testTask));

        PlanningTaskException exception = assertThrows(
                PlanningTaskException.class,
                () -> taskService.addDependency(TEST_USER, 1L, 1L)
        );
        assertEquals(PlanningTaskException.ErrorCode.SELF_DEPENDENCY, exception.getErrorCode());
    }

    @Test
    void addDependency_CrossProject_Fails() {
        PlanningTask task1 = new PlanningTask(1L, "Task 1");
        task1.setId(1L);
        task1.setProjectId(1L);
        task1.setUserEmail(TEST_USER);

        PlanningTask task2 = new PlanningTask(2L, "Task 2");
        task2.setId(2L);
        task2.setProjectId(2L);
        task2.setUserEmail(TEST_USER);

        when(taskRepository.findByIdAndUserEmail(1L, TEST_USER)).thenReturn(Optional.of(task1));
        when(taskRepository.findByIdAndUserEmail(2L, TEST_USER)).thenReturn(Optional.of(task2));
        when(taskRepository.findById(1L)).thenReturn(Optional.of(task1));
        when(taskRepository.findById(2L)).thenReturn(Optional.of(task2));

        PlanningTaskException exception = assertThrows(
                PlanningTaskException.class,
                () -> taskService.addDependency(TEST_USER, 1L, 2L)
        );
        assertEquals(PlanningTaskException.ErrorCode.CROSS_PROJECT_DEPENDENCY, exception.getErrorCode());
    }

    @Test
    void addDependency_Circular_Fails() {
        PlanningTask task1 = new PlanningTask(1L, "Task 1");
        task1.setId(1L);
        task1.setProjectId(1L);
        task1.setUserEmail(TEST_USER);

        PlanningTask task2 = new PlanningTask(1L, "Task 2");
        task2.setId(2L);
        task2.setProjectId(1L);
        task2.setUserEmail(TEST_USER);

        when(taskRepository.findByIdAndUserEmail(2L, TEST_USER)).thenReturn(Optional.of(task2));
        when(taskRepository.findByIdAndUserEmail(1L, TEST_USER)).thenReturn(Optional.of(task1));
        when(taskRepository.findById(2L)).thenReturn(Optional.of(task2));
        when(taskRepository.findById(1L)).thenReturn(Optional.of(task1));
        when(dependencyRepository.existsByDependentTaskIdAndDependsOnTaskId(2L, 1L)).thenReturn(false);
        when(dependencyRepository.findDependsOnIdsByTaskId(1L)).thenReturn(List.of(2L));

        PlanningTaskException exception = assertThrows(
                PlanningTaskException.class,
                () -> taskService.addDependency(TEST_USER, 2L, 1L)
        );
        assertEquals(PlanningTaskException.ErrorCode.CIRCULAR_DEPENDENCY, exception.getErrorCode());
    }

    @Test
    void deleteTask_Success() {
        when(taskRepository.findByIdAndUserEmail(1L, TEST_USER)).thenReturn(Optional.of(testTask));
        when(taskRepository.existsByParentTaskId(1L)).thenReturn(false);
        when(dependencyRepository.findDependentIdsByTaskId(1L)).thenReturn(new ArrayList<>());

        assertDoesNotThrow(() -> taskService.deleteTask(TEST_USER, 1L));
        verify(taskRepository).delete(testTask);
    }

    @Test
    void deleteTask_HasChildren_Fails() {
        when(taskRepository.findByIdAndUserEmail(1L, TEST_USER)).thenReturn(Optional.of(testTask));
        when(taskRepository.existsByParentTaskId(1L)).thenReturn(true);

        PlanningTaskException exception = assertThrows(
                PlanningTaskException.class,
                () -> taskService.deleteTask(TEST_USER, 1L)
        );
        assertEquals(PlanningTaskException.ErrorCode.HAS_CHILDREN, exception.getErrorCode());
    }

    @Test
    void deleteTask_HasDependents_Fails() {
        when(taskRepository.findByIdAndUserEmail(1L, TEST_USER)).thenReturn(Optional.of(testTask));
        when(taskRepository.existsByParentTaskId(1L)).thenReturn(false);
        when(dependencyRepository.findDependentIdsByTaskId(1L)).thenReturn(List.of(2L, 3L));

        PlanningTaskException exception = assertThrows(
                PlanningTaskException.class,
                () -> taskService.deleteTask(TEST_USER, 1L)
        );
        assertEquals(PlanningTaskException.ErrorCode.HAS_DEPENDENTS, exception.getErrorCode());
    }

    @Test
    void updateTask_Success() {
        UpdatePlanningTaskRequest request = new UpdatePlanningTaskRequest();
        request.setTitle("Updated Title");
        request.setStatus(TaskStatus.IN_PROGRESS);
        request.setEstimatedHours(16.0);

        when(taskRepository.findByIdAndUserEmail(1L, TEST_USER)).thenReturn(Optional.of(testTask));
        when(taskRepository.save(any(PlanningTask.class))).thenReturn(testTask);
        when(dependencyRepository.findDependsOnIdsByTaskId(1L)).thenReturn(new ArrayList<>());
        when(dependencyRepository.findDependentIdsByTaskId(1L)).thenReturn(new ArrayList<>());
        when(taskRepository.existsByParentTaskId(1L)).thenReturn(false);

        PlanningTaskDTO result = taskService.updateTask(TEST_USER, 1L, request);

        assertNotNull(result);
        verify(taskRepository).save(any(PlanningTask.class));
    }

    @Test
    void getTasksByProject_ReturnsHierarchy() {
        PlanningTask parentTask = new PlanningTask(1L, "Parent");
        parentTask.setId(1L);
        parentTask.setProjectId(1L);
        parentTask.setOrderIndex(0);
        parentTask.setStatus(TaskStatus.TODO);
        parentTask.setUserEmail(TEST_USER);

        PlanningTask childTask = new PlanningTask(1L, "Child");
        childTask.setId(2L);
        childTask.setProjectId(1L);
        childTask.setParentTaskId(1L);
        childTask.setOrderIndex(0);
        childTask.setStatus(TaskStatus.TODO);
        childTask.setUserEmail(TEST_USER);

        when(taskRepository.findByUserEmailAndProjectIdOrderByOrderIndexAsc(TEST_USER, 1L))
                .thenReturn(List.of(parentTask, childTask));
        when(dependencyRepository.findDependsOnIdsByTaskId(any())).thenReturn(new ArrayList<>());
        when(dependencyRepository.findDependentIdsByTaskId(any())).thenReturn(new ArrayList<>());
        when(taskRepository.existsByParentTaskId(1L)).thenReturn(true);
        when(taskRepository.existsByParentTaskId(2L)).thenReturn(false);

        List<PlanningTaskDTO> result = taskService.getTasksByProject(TEST_USER, 1L);

        assertEquals(1, result.size());
        assertEquals("Parent", result.get(0).getTitle());
        assertEquals(1, result.get(0).getChildren().size());
        assertEquals("Child", result.get(0).getChildren().get(0).getTitle());
    }

    @Test
    void logTime_Success() {
        testTask.setLoggedHours(5.0);
        when(taskRepository.findByIdAndUserEmail(1L, TEST_USER)).thenReturn(Optional.of(testTask));
        when(taskRepository.save(any(PlanningTask.class))).thenReturn(testTask);
        when(dependencyRepository.findDependsOnIdsByTaskId(1L)).thenReturn(new ArrayList<>());
        when(dependencyRepository.findDependentIdsByTaskId(1L)).thenReturn(new ArrayList<>());
        when(taskRepository.existsByParentTaskId(1L)).thenReturn(false);

        PlanningTaskDTO result = taskService.logTime(TEST_USER, 1L, 3.0);

        assertNotNull(result);
        assertEquals(8.0, testTask.getLoggedHours());
        verify(taskRepository).save(testTask);
    }
}
