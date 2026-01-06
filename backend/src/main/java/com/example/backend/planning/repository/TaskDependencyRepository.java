package com.example.backend.planning.repository;

import com.example.backend.planning.TaskDependency;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface TaskDependencyRepository extends JpaRepository<TaskDependency, Long> {

    // Find all dependencies for a task (tasks this task depends on)
    @Query("SELECT td FROM TaskDependency td WHERE td.dependentTask.id = :taskId")
    List<TaskDependency> findByDependentTaskId(@Param("taskId") Long taskId);

    // Find all dependents of a task (tasks that depend on this task)
    @Query("SELECT td FROM TaskDependency td WHERE td.dependsOnTask.id = :taskId")
    List<TaskDependency> findByDependsOnTaskId(@Param("taskId") Long taskId);

    // Find a specific dependency
    @Query("SELECT td FROM TaskDependency td WHERE td.dependentTask.id = :dependentTaskId AND td.dependsOnTask.id = :dependsOnTaskId")
    Optional<TaskDependency> findByDependentTaskIdAndDependsOnTaskId(
            @Param("dependentTaskId") Long dependentTaskId,
            @Param("dependsOnTaskId") Long dependsOnTaskId);

    // Check if dependency exists
    @Query("SELECT CASE WHEN COUNT(td) > 0 THEN true ELSE false END FROM TaskDependency td WHERE td.dependentTask.id = :dependentTaskId AND td.dependsOnTask.id = :dependsOnTaskId")
    boolean existsByDependentTaskIdAndDependsOnTaskId(
            @Param("dependentTaskId") Long dependentTaskId,
            @Param("dependsOnTaskId") Long dependsOnTaskId);

    // Delete all dependencies where task is the dependent
    @Modifying
    @Query("DELETE FROM TaskDependency td WHERE td.dependentTask.id = :taskId")
    void deleteByDependentTaskId(@Param("taskId") Long taskId);

    // Delete all dependencies where task is depended on
    @Modifying
    @Query("DELETE FROM TaskDependency td WHERE td.dependsOnTask.id = :taskId")
    void deleteByDependsOnTaskId(@Param("taskId") Long taskId);

    // Find all dependencies for tasks in a project
    @Query("SELECT td FROM TaskDependency td WHERE td.dependentTask.projectId = :projectId")
    List<TaskDependency> findByProjectId(@Param("projectId") Long projectId);

    // Get IDs of tasks that this task depends on
    @Query("SELECT td.dependsOnTask.id FROM TaskDependency td WHERE td.dependentTask.id = :taskId")
    List<Long> findDependsOnIdsByTaskId(@Param("taskId") Long taskId);

    // Get IDs of tasks that depend on this task
    @Query("SELECT td.dependentTask.id FROM TaskDependency td WHERE td.dependsOnTask.id = :taskId")
    List<Long> findDependentIdsByTaskId(@Param("taskId") Long taskId);

    // Check if adding a dependency would create a cycle (simplified version)
    // Returns true if dependsOnTaskId already depends (directly or indirectly) on dependentTaskId
    @Query(value = """
        WITH RECURSIVE dependency_chain AS (
            SELECT depends_on_task_id AS task_id FROM task_dependencies WHERE dependent_task_id = :dependsOnTaskId
            UNION ALL
            SELECT td.depends_on_task_id FROM task_dependencies td
            INNER JOIN dependency_chain dc ON td.dependent_task_id = dc.task_id
        )
        SELECT CASE WHEN EXISTS (SELECT 1 FROM dependency_chain WHERE task_id = :dependentTaskId) THEN true ELSE false END
        """, nativeQuery = true)
    boolean wouldCreateCycle(@Param("dependentTaskId") Long dependentTaskId, @Param("dependsOnTaskId") Long dependsOnTaskId);
}
