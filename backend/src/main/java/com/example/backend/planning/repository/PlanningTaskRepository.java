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

    // user-scoped queries
    List<PlanningTask> findByUserEmailOrderByCreatedAtDesc(String userEmail);

    List<PlanningTask> findByUserEmailAndStatusOrderByCreatedAtDesc(String userEmail, TaskStatus status);

    List<PlanningTask> findByUserEmailAndSourceOrderByCreatedAtDesc(String userEmail, TaskSource source);

    List<PlanningTask> findByUserEmailAndStatusAndSourceOrderByCreatedAtDesc(String userEmail, TaskStatus status, TaskSource source);

    Optional<PlanningTask> findByIdAndUserEmail(Long id, String userEmail);

    boolean existsByIdAndUserEmail(Long id, String userEmail);

    @Query("SELECT COALESCE(MAX(t.orderIndex), -1) FROM PlanningTask t WHERE t.userEmail = :userEmail AND t.projectId IS NULL AND t.parentTaskId IS NULL")
    Integer findMaxOrderIndexByUserEmailAndProjectNullAndParentNull(@Param("userEmail") String userEmail);

    List<PlanningTask> findByUserEmailAndProjectIdOrderByOrderIndexAsc(String userEmail, Long projectId);

    List<PlanningTask> findByUserEmailAndProjectIdAndParentTaskIdIsNullOrderByOrderIndexAsc(String userEmail, Long projectId);

    List<PlanningTask> findByParentTaskIdOrderByOrderIndexAsc(Long parentTaskId);

    List<PlanningTask> findByProjectIdAndStatus(Long projectId, TaskStatus status);

    List<PlanningTask> findByAssigneeId(Long assigneeId);

    boolean existsByParentTaskId(Long parentTaskId);

    long countByParentTaskId(Long parentTaskId);

    @Query("SELECT COALESCE(MAX(t.orderIndex), -1) FROM PlanningTask t WHERE t.projectId = :projectId AND t.parentTaskId IS NULL")
    Integer findMaxOrderIndexByProjectIdAndParentNull(@Param("projectId") Long projectId);

    @Query("SELECT COALESCE(MAX(t.orderIndex), -1) FROM PlanningTask t WHERE t.parentTaskId = :parentTaskId")
    Integer findMaxOrderIndexByParentTaskId(@Param("parentTaskId") Long parentTaskId);

    @Query("SELECT t FROM PlanningTask t WHERE t.id = :taskId")
    Optional<PlanningTask> findByIdWithProject(@Param("taskId") Long taskId);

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

    @Query("SELECT COALESCE(SUM(t.estimatedHours), 0) FROM PlanningTask t WHERE t.parentTaskId = :parentTaskId")
    Double sumEstimatedHoursByParentTaskId(@Param("parentTaskId") Long parentTaskId);

    @Query("SELECT COALESCE(SUM(t.loggedHours), 0) FROM PlanningTask t WHERE t.parentTaskId = :parentTaskId")
    Double sumLoggedHoursByParentTaskId(@Param("parentTaskId") Long parentTaskId);
}
