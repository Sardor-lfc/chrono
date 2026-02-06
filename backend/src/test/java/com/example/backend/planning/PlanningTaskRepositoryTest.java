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

    private static final String TEST_USER = "test@example.com";

    @Test
    void findByUserEmailAndProjectId_ReturnsTasksOrdered() {
        PlanningTask task1 = new PlanningTask(1L, "Task 1");
        task1.setOrderIndex(1);
        task1.setStatus(TaskStatus.TODO);
        task1.setUserEmail(TEST_USER);

        PlanningTask task2 = new PlanningTask(1L, "Task 2");
        task2.setOrderIndex(0);
        task2.setStatus(TaskStatus.TODO);
        task2.setUserEmail(TEST_USER);

        entityManager.persist(task1);
        entityManager.persist(task2);
        entityManager.flush();

        List<PlanningTask> result = repository.findByUserEmailAndProjectIdOrderByOrderIndexAsc(TEST_USER, 1L);

        assertEquals(2, result.size());
        assertEquals("Task 2", result.get(0).getTitle());
        assertEquals("Task 1", result.get(1).getTitle());
    }

    @Test
    void findByUserEmailAndProjectIdAndParentNull_ReturnsRootTasks() {
        PlanningTask rootTask = new PlanningTask(1L, "Root Task");
        rootTask.setOrderIndex(0);
        rootTask.setStatus(TaskStatus.TODO);
        rootTask.setUserEmail(TEST_USER);
        entityManager.persist(rootTask);
        entityManager.flush();

        PlanningTask childTask = new PlanningTask(1L, "Child Task");
        childTask.setParentTaskId(rootTask.getId());
        childTask.setOrderIndex(0);
        childTask.setStatus(TaskStatus.TODO);
        childTask.setUserEmail(TEST_USER);
        entityManager.persist(childTask);
        entityManager.flush();

        List<PlanningTask> result = repository.findByUserEmailAndProjectIdAndParentTaskIdIsNullOrderByOrderIndexAsc(TEST_USER, 1L);

        assertEquals(1, result.size());
        assertEquals("Root Task", result.get(0).getTitle());
    }

    @Test
    void findByParentTaskId_ReturnsChildren() {
        PlanningTask rootTask = new PlanningTask(1L, "Root Task");
        rootTask.setOrderIndex(0);
        rootTask.setStatus(TaskStatus.TODO);
        rootTask.setUserEmail(TEST_USER);
        entityManager.persist(rootTask);
        entityManager.flush();

        PlanningTask child1 = new PlanningTask(1L, "Child 1");
        child1.setParentTaskId(rootTask.getId());
        child1.setOrderIndex(0);
        child1.setStatus(TaskStatus.TODO);
        child1.setUserEmail(TEST_USER);

        PlanningTask child2 = new PlanningTask(1L, "Child 2");
        child2.setParentTaskId(rootTask.getId());
        child2.setOrderIndex(1);
        child2.setStatus(TaskStatus.TODO);
        child2.setUserEmail(TEST_USER);

        entityManager.persist(child1);
        entityManager.persist(child2);
        entityManager.flush();

        List<PlanningTask> result = repository.findByParentTaskIdOrderByOrderIndexAsc(rootTask.getId());

        assertEquals(2, result.size());
        assertEquals("Child 1", result.get(0).getTitle());
        assertEquals("Child 2", result.get(1).getTitle());
    }

    @Test
    void existsByParentTaskId_ReturnsTrueWhenChildrenExist() {
        PlanningTask rootTask = new PlanningTask(1L, "Root Task");
        rootTask.setOrderIndex(0);
        rootTask.setStatus(TaskStatus.TODO);
        rootTask.setUserEmail(TEST_USER);
        entityManager.persist(rootTask);
        entityManager.flush();

        PlanningTask child = new PlanningTask(1L, "Child");
        child.setParentTaskId(rootTask.getId());
        child.setOrderIndex(0);
        child.setStatus(TaskStatus.TODO);
        child.setUserEmail(TEST_USER);
        entityManager.persist(child);
        entityManager.flush();

        assertTrue(repository.existsByParentTaskId(rootTask.getId()));
    }

    @Test
    void existsByParentTaskId_ReturnsFalseWhenNoChildren() {
        PlanningTask rootTask = new PlanningTask(1L, "Root Task");
        rootTask.setOrderIndex(0);
        rootTask.setStatus(TaskStatus.TODO);
        rootTask.setUserEmail(TEST_USER);
        entityManager.persist(rootTask);
        entityManager.flush();

        assertFalse(repository.existsByParentTaskId(rootTask.getId()));
    }

    @Test
    void findByProjectIdAndStatus_FiltersCorrectly() {
        PlanningTask todoTask = new PlanningTask(1L, "Todo Task");
        todoTask.setStatus(TaskStatus.TODO);
        todoTask.setOrderIndex(0);
        todoTask.setUserEmail(TEST_USER);

        PlanningTask doneTask = new PlanningTask(1L, "Done Task");
        doneTask.setStatus(TaskStatus.DONE);
        doneTask.setOrderIndex(1);
        doneTask.setUserEmail(TEST_USER);

        entityManager.persist(todoTask);
        entityManager.persist(doneTask);
        entityManager.flush();

        List<PlanningTask> todoTasks = repository.findByProjectIdAndStatus(1L, TaskStatus.TODO);
        List<PlanningTask> doneTasks = repository.findByProjectIdAndStatus(1L, TaskStatus.DONE);

        assertEquals(1, todoTasks.size());
        assertEquals("Todo Task", todoTasks.get(0).getTitle());
        assertEquals(1, doneTasks.size());
        assertEquals("Done Task", doneTasks.get(0).getTitle());
    }

    @Test
    void findMaxOrderIndex_ReturnsCorrectValue() {
        PlanningTask task1 = new PlanningTask(1L, "Task 1");
        task1.setOrderIndex(5);
        task1.setStatus(TaskStatus.TODO);
        task1.setUserEmail(TEST_USER);

        PlanningTask task2 = new PlanningTask(1L, "Task 2");
        task2.setOrderIndex(10);
        task2.setStatus(TaskStatus.TODO);
        task2.setUserEmail(TEST_USER);

        entityManager.persist(task1);
        entityManager.persist(task2);
        entityManager.flush();

        Integer maxIndex = repository.findMaxOrderIndexByProjectIdAndParentNull(1L);

        assertEquals(10, maxIndex);
    }

    @Test
    void findMaxOrderIndex_ReturnsMinusOneWhenEmpty() {
        Integer maxIndex = repository.findMaxOrderIndexByProjectIdAndParentNull(999L);
        assertEquals(-1, maxIndex);
    }

    @Test
    void sumEstimatedHours_CalculatesCorrectly() {
        PlanningTask rootTask = new PlanningTask(1L, "Root");
        rootTask.setOrderIndex(0);
        rootTask.setStatus(TaskStatus.TODO);
        rootTask.setUserEmail(TEST_USER);
        entityManager.persist(rootTask);
        entityManager.flush();

        PlanningTask child1 = new PlanningTask(1L, "Child 1");
        child1.setParentTaskId(rootTask.getId());
        child1.setEstimatedHours(5.0);
        child1.setOrderIndex(0);
        child1.setStatus(TaskStatus.TODO);
        child1.setUserEmail(TEST_USER);

        PlanningTask child2 = new PlanningTask(1L, "Child 2");
        child2.setParentTaskId(rootTask.getId());
        child2.setEstimatedHours(3.0);
        child2.setOrderIndex(1);
        child2.setStatus(TaskStatus.TODO);
        child2.setUserEmail(TEST_USER);

        entityManager.persist(child1);
        entityManager.persist(child2);
        entityManager.flush();

        Double sum = repository.sumEstimatedHoursByParentTaskId(rootTask.getId());

        assertEquals(8.0, sum);
    }

    @Test
    void testUserIsolation() {
        String otherUser = "other@example.com";

        PlanningTask myTask = new PlanningTask(1L, "My Task");
        myTask.setOrderIndex(0);
        myTask.setStatus(TaskStatus.TODO);
        myTask.setUserEmail(TEST_USER);

        PlanningTask otherTask = new PlanningTask(1L, "Other Task");
        otherTask.setOrderIndex(0);
        otherTask.setStatus(TaskStatus.TODO);
        otherTask.setUserEmail(otherUser);

        entityManager.persist(myTask);
        entityManager.persist(otherTask);
        entityManager.flush();

        List<PlanningTask> myTasks = repository.findByUserEmailAndProjectIdOrderByOrderIndexAsc(TEST_USER, 1L);
        assertEquals(1, myTasks.size());
        assertEquals("My Task", myTasks.get(0).getTitle());
    }
}
