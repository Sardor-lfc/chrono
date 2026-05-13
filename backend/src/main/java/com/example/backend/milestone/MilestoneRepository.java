package com.example.backend.milestone;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface MilestoneRepository extends JpaRepository<Milestone, Long> {

    List<Milestone> findByProjectIdOrderByOrderIndexAsc(Long projectId);

    List<Milestone> findByProjectIdOrderByDueDateAsc(Long projectId);

    List<Milestone> findByProjectIdIn(List<Long> projectIds);

    @Query("SELECT m FROM Milestone m WHERE m.projectId IN :projectIds AND m.dueDate BETWEEN :today AND :future AND m.status != 'COMPLETED' ORDER BY m.dueDate ASC")
    List<Milestone> findUpcomingForProjects(@Param("projectIds") List<Long> projectIds, @Param("today") LocalDate today, @Param("future") LocalDate future);

    @Query("SELECT m FROM Milestone m WHERE m.projectId IN :projectIds AND m.dueDate <= :date AND m.status != 'COMPLETED' ORDER BY m.dueDate ASC")
    List<Milestone> findOverdueForProjects(@Param("projectIds") List<Long> projectIds, @Param("date") LocalDate date);

    List<Milestone> findByStatus(MilestoneStatus status);

    List<Milestone> findByProjectIdAndStatus(Long projectId, MilestoneStatus status);

    // gets milestones past their due date that aren't done
    @Query("SELECT m FROM Milestone m WHERE m.dueDate <= :date AND m.status != 'COMPLETED' ORDER BY m.dueDate ASC")
    List<Milestone> findOverdueMilestones(@Param("date") LocalDate date);

    @Query("SELECT m FROM Milestone m WHERE m.dueDate BETWEEN :start AND :end ORDER BY m.dueDate ASC")
    List<Milestone> findMilestonesBetweenDates(@Param("start") LocalDate start, @Param("end") LocalDate end);

    @Query("SELECT COALESCE(MAX(m.orderIndex), -1) FROM Milestone m WHERE m.projectId = :projectId")
    Integer findMaxOrderIndexByProjectId(@Param("projectId") Long projectId);

    @Query("SELECT COUNT(m) FROM Milestone m WHERE m.projectId = :projectId AND m.status = :status")
    Long countByProjectIdAndStatus(@Param("projectId") Long projectId, @Param("status") MilestoneStatus status);

    // milestones coming up in next N days
    @Query("SELECT m FROM Milestone m WHERE m.dueDate BETWEEN :today AND :future AND m.status != 'COMPLETED' ORDER BY m.dueDate ASC")
    List<Milestone> findUpcomingMilestones(@Param("today") LocalDate today, @Param("future") LocalDate future);
}
