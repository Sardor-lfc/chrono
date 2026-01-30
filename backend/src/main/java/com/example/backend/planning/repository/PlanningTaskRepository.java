package com.example.backend.planning.repository;

import com.example.backend.planning.PlanningTask;
import com.example.backend.planning.TaskSource;
import com.example.backend.planning.TaskStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PlanningTaskRepository extends JpaRepository<PlanningTask, Long> {

    // All tasks ordered by newest first (for /Tasks page)
    List<PlanningTask> findAllByOrderByCreatedAtDesc();

    List<PlanningTask> findByStatusOrderByCreatedAtDesc(TaskStatus status);

    List<PlanningTask> findBySourceOrderByCreatedAtDesc(TaskSource source);

    List<PlanningTask> findByStatusAndSourceOrderByCreatedAtDesc(TaskStatus status, TaskSource source);

    // Max order index for tasks without a project (standalone tasks)
    @Query("SELECT COALESCE(MAX(t.orderIndex), -1) FROM PlanningTask t WHERE t.projectId IS NULL AND t.parentTaskId IS NULL")
    Integer findMaxOrderIndexByProjectNullAndParentNull();

    List<PlanningTask> findByProjectIdOrderByOrderIndexAsc(Long projectId);

    // Find root tasks (no parent) for a project
    List<PlanningTask> findByProjectIdAndParentTaskIdIsNullOrderByOrderIndexAsc(Long projectId);

    // Find children of a parent task
    List<PlanningTask> findByParentTaskIdOrderByOrderIndexAsc(Long parentTaskId);

    // Find tasks by status
    List<PlanningTask> findByProjectIdAndStatus(Long projectId, TaskStatus status);

    // Find tasks assigned to a user
    List<PlanningTask> findByAssigneeId(Long assigneeId);

    // Find tasks by project and assignee
    List<PlanningTask> findByProjectIdAndAssigneeId(Long projectId, Long assigneeId);

    // Check if a task has children
    boolean existsByParentTaskId(Long parentTaskId);

    // Count children
    long countByParentTaskId(Long parentTaskId);

    // Get max order index for a project at root level
    @Query("SELECT COALESCE(MAX(t.orderIndex), -1) FROM PlanningTask t WHERE t.projectId = :projectId AND t.parentTaskId IS NULL")
    Integer findMaxOrderIndexByProjectIdAndParentNull(@Param("projectId") Long projectId);

    // Get max order index for children of a parent
    @Query("SELECT COALESCE(MAX(t.orderIndex), -1) FROM PlanningTask t WHERE t.parentTaskId = :parentTaskId")
    Integer findMaxOrderIndexByParentTaskId(@Param("parentTaskId") Long parentTaskId);

    // Find task with its project (for validation)
    @Query("SELECT t FROM PlanningTask t WHERE t.id = :taskId")
    Optional<PlanningTask> findByIdWithProject(@Param("taskId") Long taskId);

    // Find all descendant task IDs (for cycle detection) - recursive CTE
    // Note: This is PostgreSQL specific. For other DBs, we'll handle this in Java.
    @Query(value = """
        WITH RECURSIVE descendants AS (
            SELECT id FROM planning_tasks WHERE parent_task_id = :taskId
            UNION ALL
            SELECT t.id FROM planning_tasks t
            INNER JOIN descendants d ON t.parent_task_id = d.id
        )
        SELECT id FROM descendants
        """, nativeQuery = true)
    List<Long> findAllDescendantIds(@Param("taskId") Long taskId);

    // Sum of estimated hours for children
    @Query("SELECT COALESCE(SUM(t.estimatedHours), 0) FROM PlanningTask t WHERE t.parentTaskId = :parentTaskId")
    Double sumEstimatedHoursByParentTaskId(@Param("parentTaskId") Long parentTaskId);

    // Sum of logged hours for children
    @Query("SELECT COALESCE(SUM(t.loggedHours), 0) FROM PlanningTask t WHERE t.parentTaskId = :parentTaskId")
    Double sumLoggedHoursByParentTaskId(@Param("parentTaskId") Long parentTaskId);
}
