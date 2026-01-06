package com.example.backend.planning;

import com.example.backend.planning.repository.PlanningTaskRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;
import org.springframework.boot.test.autoconfigure.orm.jpa.TestEntityManager;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

@DataJpaTest
class PlanningTaskRepositoryTest {

    @Autowired
    private TestEntityManager entityManager;

    @Autowired
    private PlanningTaskRepository repository;

    @Test
    void findByProjectId_ReturnsTasksOrdered() {
        // Arrange
        PlanningTask task1 = new PlanningTask(1L, "Task 1");
        task1.setOrderIndex(1);
        task1.setStatus(TaskStatus.TODO);

        PlanningTask task2 = new PlanningTask(1L, "Task 2");
        task2.setOrderIndex(0);
        task2.setStatus(TaskStatus.TODO);

        entityManager.persist(task1);
        entityManager.persist(task2);
        entityManager.flush();

        // Act
        List<PlanningTask> result = repository.findByProjectIdOrderByOrderIndexAsc(1L);

        // Assert
        assertEquals(2, result.size());
        assertEquals("Task 2", result.get(0).getTitle()); // Order 0 first
        assertEquals("Task 1", result.get(1).getTitle()); // Order 1 second
    }

    @Test
    void findByProjectIdAndParentTaskIdIsNull_ReturnsRootTasks() {
        // Arrange
        PlanningTask rootTask = new PlanningTask(1L, "Root Task");
        rootTask.setOrderIndex(0);
        rootTask.setStatus(TaskStatus.TODO);
        entityManager.persist(rootTask);
        entityManager.flush();

        PlanningTask childTask = new PlanningTask(1L, "Child Task");
        childTask.setParentTaskId(rootTask.getId());
        childTask.setOrderIndex(0);
        childTask.setStatus(TaskStatus.TODO);
        entityManager.persist(childTask);
        entityManager.flush();

        // Act
        List<PlanningTask> result = repository.findByProjectIdAndParentTaskIdIsNullOrderByOrderIndexAsc(1L);

        // Assert
        assertEquals(1, result.size());
        assertEquals("Root Task", result.get(0).getTitle());
    }

    @Test
    void findByParentTaskId_ReturnsChildren() {
        // Arrange
        PlanningTask rootTask = new PlanningTask(1L, "Root Task");
        rootTask.setOrderIndex(0);
        rootTask.setStatus(TaskStatus.TODO);
        entityManager.persist(rootTask);
        entityManager.flush();

        PlanningTask child1 = new PlanningTask(1L, "Child 1");
        child1.setParentTaskId(rootTask.getId());
        child1.setOrderIndex(0);
        child1.setStatus(TaskStatus.TODO);

        PlanningTask child2 = new PlanningTask(1L, "Child 2");
        child2.setParentTaskId(rootTask.getId());
        child2.setOrderIndex(1);
        child2.setStatus(TaskStatus.TODO);

        entityManager.persist(child1);
        entityManager.persist(child2);
        entityManager.flush();

        // Act
        List<PlanningTask> result = repository.findByParentTaskIdOrderByOrderIndexAsc(rootTask.getId());

        // Assert
        assertEquals(2, result.size());
        assertEquals("Child 1", result.get(0).getTitle());
        assertEquals("Child 2", result.get(1).getTitle());
    }

    @Test
    void existsByParentTaskId_ReturnsTrueWhenChildrenExist() {
        // Arrange
        PlanningTask rootTask = new PlanningTask(1L, "Root Task");
        rootTask.setOrderIndex(0);
        rootTask.setStatus(TaskStatus.TODO);
        entityManager.persist(rootTask);
        entityManager.flush();

        PlanningTask child = new PlanningTask(1L, "Child");
        child.setParentTaskId(rootTask.getId());
        child.setOrderIndex(0);
        child.setStatus(TaskStatus.TODO);
        entityManager.persist(child);
        entityManager.flush();

        // Act & Assert
        assertTrue(repository.existsByParentTaskId(rootTask.getId()));
    }

    @Test
    void existsByParentTaskId_ReturnsFalseWhenNoChildren() {
        // Arrange
        PlanningTask rootTask = new PlanningTask(1L, "Root Task");
        rootTask.setOrderIndex(0);
        rootTask.setStatus(TaskStatus.TODO);
        entityManager.persist(rootTask);
        entityManager.flush();

        // Act & Assert
        assertFalse(repository.existsByParentTaskId(rootTask.getId()));
    }

    @Test
    void findByProjectIdAndStatus_FiltersCorrectly() {
        // Arrange
        PlanningTask todoTask = new PlanningTask(1L, "Todo Task");
        todoTask.setStatus(TaskStatus.TODO);
        todoTask.setOrderIndex(0);

        PlanningTask doneTask = new PlanningTask(1L, "Done Task");
        doneTask.setStatus(TaskStatus.DONE);
        doneTask.setOrderIndex(1);

        entityManager.persist(todoTask);
        entityManager.persist(doneTask);
        entityManager.flush();

        // Act
        List<PlanningTask> todoTasks = repository.findByProjectIdAndStatus(1L, TaskStatus.TODO);
        List<PlanningTask> doneTasks = repository.findByProjectIdAndStatus(1L, TaskStatus.DONE);

        // Assert
        assertEquals(1, todoTasks.size());
        assertEquals("Todo Task", todoTasks.get(0).getTitle());
        assertEquals(1, doneTasks.size());
        assertEquals("Done Task", doneTasks.get(0).getTitle());
    }

    @Test
    void findMaxOrderIndex_ReturnsCorrectValue() {
        // Arrange
        PlanningTask task1 = new PlanningTask(1L, "Task 1");
        task1.setOrderIndex(5);
        task1.setStatus(TaskStatus.TODO);

        PlanningTask task2 = new PlanningTask(1L, "Task 2");
        task2.setOrderIndex(10);
        task2.setStatus(TaskStatus.TODO);

        entityManager.persist(task1);
        entityManager.persist(task2);
        entityManager.flush();

        // Act
        Integer maxIndex = repository.findMaxOrderIndexByProjectIdAndParentNull(1L);

        // Assert
        assertEquals(10, maxIndex);
    }

    @Test
    void findMaxOrderIndex_ReturnsMinusOneWhenEmpty() {
        // Act
        Integer maxIndex = repository.findMaxOrderIndexByProjectIdAndParentNull(999L);

        // Assert
        assertEquals(-1, maxIndex);
    }

    @Test
    void sumEstimatedHours_CalculatesCorrectly() {
        // Arrange
        PlanningTask rootTask = new PlanningTask(1L, "Root");
        rootTask.setOrderIndex(0);
        rootTask.setStatus(TaskStatus.TODO);
        entityManager.persist(rootTask);
        entityManager.flush();

        PlanningTask child1 = new PlanningTask(1L, "Child 1");
        child1.setParentTaskId(rootTask.getId());
        child1.setEstimatedHours(5.0);
        child1.setOrderIndex(0);
        child1.setStatus(TaskStatus.TODO);

        PlanningTask child2 = new PlanningTask(1L, "Child 2");
        child2.setParentTaskId(rootTask.getId());
        child2.setEstimatedHours(3.0);
        child2.setOrderIndex(1);
        child2.setStatus(TaskStatus.TODO);

        entityManager.persist(child1);
        entityManager.persist(child2);
        entityManager.flush();

        // Act
        Double sum = repository.sumEstimatedHoursByParentTaskId(rootTask.getId());

        // Assert
        assertEquals(8.0, sum);
    }
}
