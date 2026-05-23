package com.example.backend.planning.service;

import com.example.backend.ProjectEntryRepository;
import com.example.backend.planning.PlanningTask;
import com.example.backend.planning.TaskSource;
import com.example.backend.planning.TaskStatus;
import com.example.backend.planning.dto.PlanningTaskDTO;
import com.example.backend.planning.repository.PlanningTaskRepository;
import com.example.backend.planning.repository.TaskDependencyRepository;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

// turns PlanningTask entities into the DTOs the API returns, including the tree rollups and at-risk flags
@Component
public class PlanningTaskMapper {

    private final PlanningTaskRepository taskRepository;
    private final TaskDependencyRepository dependencyRepository;
    private final ProjectEntryRepository projectRepository;

    public PlanningTaskMapper(
            PlanningTaskRepository taskRepository,
            TaskDependencyRepository dependencyRepository,
            ProjectEntryRepository projectRepository) {
        this.taskRepository = taskRepository;
        this.dependencyRepository = dependencyRepository;
        this.projectRepository = projectRepository;
    }

    public PlanningTaskDTO convertToDTO(PlanningTask task, Map<Long, List<PlanningTask>> childrenMap) {
        PlanningTaskDTO dto = convertToFlatDTO(task);

        List<PlanningTask> children = childrenMap.get(task.getId());
        if (children != null && !children.isEmpty()) {
            List<PlanningTaskDTO> childDTOs = children.stream()
                    .map(child -> convertToDTO(child, childrenMap))
                    .collect(Collectors.toList());
            dto.setChildren(childDTOs);
            dto.setHasChildren(true);
            calculateRollups(dto, childDTOs);
        }

        return dto;
    }

    public PlanningTaskDTO convertToFlatDTOWithProjectName(PlanningTask task) {
        PlanningTaskDTO dto = convertToFlatDTO(task);
        if (task.getProjectId() != null) {
            projectRepository.findById(task.getProjectId())
                    .ifPresent(project -> dto.setProjectName(project.getName()));
        }
        return dto;
    }

    public PlanningTaskDTO convertToFlatDTO(PlanningTask task) {
        PlanningTaskDTO dto = new PlanningTaskDTO();
        dto.setId(task.getId());
        dto.setProjectId(task.getProjectId());
        dto.setParentTaskId(task.getParentTaskId());
        dto.setTitle(task.getTitle());
        dto.setDescription(task.getDescription());
        dto.setStatus(task.getStatus());
        dto.setStartDate(task.getStartDate());
        dto.setEndDate(task.getEndDate());
        dto.setEstimatedHours(task.getEstimatedHours());
        dto.setLoggedHours(task.getLoggedHours());
        dto.setAssigneeId(task.getAssigneeId());
        dto.setAssigneeName(task.getAssigneeName());
        dto.setOrderIndex(task.getOrderIndex());
        dto.setCreatedAt(task.getCreatedAt());
        dto.setUpdatedAt(task.getUpdatedAt());
        dto.setSource(task.getSource() != null ? task.getSource().name() : TaskSource.MANUAL.name());
        dto.setTeam(task.getTeam());

        List<Long> dependsOnIds = dependencyRepository.findDependsOnIdsByTaskId(task.getId());
        dto.setDependsOnIds(dependsOnIds);

        List<Long> dependentIds = dependencyRepository.findDependentIdsByTaskId(task.getId());
        dto.setDependentIds(dependentIds);

        Double est = task.getEstimatedHours() != null ? task.getEstimatedHours() : 0.0;
        Double logged = task.getLoggedHours() != null ? task.getLoggedHours() : 0.0;
        dto.setRemainingHours(Math.max(0, est - logged));

        checkAtRiskStatus(dto, dependsOnIds);
        dto.setHasChildren(taskRepository.existsByParentTaskId(task.getId()));

        return dto;
    }

    private void calculateRollups(PlanningTaskDTO parent, List<PlanningTaskDTO> children) {
        double totalEstimated = 0;
        double totalLogged = 0;
        boolean hasBlocked = false;
        boolean hasInProgress = false;
        boolean allDone = true;

        for (PlanningTaskDTO child : children) {
            Double childEstimated = child.getTotalEstimatedHours() != null
                    ? child.getTotalEstimatedHours()
                    : (child.getEstimatedHours() != null ? child.getEstimatedHours() : 0);
            Double childLogged = child.getTotalLoggedHours() != null
                    ? child.getTotalLoggedHours()
                    : (child.getLoggedHours() != null ? child.getLoggedHours() : 0);

            totalEstimated += childEstimated;
            totalLogged += childLogged;

            TaskStatus childStatus = child.getComputedStatus() != null ? child.getComputedStatus() : child.getStatus();
            if (childStatus == TaskStatus.BLOCKED) hasBlocked = true;
            if (childStatus == TaskStatus.IN_PROGRESS) hasInProgress = true;
            if (childStatus != TaskStatus.DONE) allDone = false;
        }

        parent.setTotalEstimatedHours(totalEstimated);
        parent.setTotalLoggedHours(totalLogged);
        parent.setRemainingHours(Math.max(0, totalEstimated - totalLogged));

        if (hasBlocked) parent.setComputedStatus(TaskStatus.BLOCKED);
        else if (hasInProgress) parent.setComputedStatus(TaskStatus.IN_PROGRESS);
        else if (allDone) parent.setComputedStatus(TaskStatus.DONE);
        else parent.setComputedStatus(TaskStatus.TODO);
    }

    private void checkAtRiskStatus(PlanningTaskDTO dto, List<Long> dependsOnIds) {
        if (dto.getStartDate() == null || dependsOnIds.isEmpty()) {
            dto.setAtRisk(false);
            return;
        }

        LocalDate startDate = dto.getStartDate();

        for (Long depId : dependsOnIds) {
            taskRepository.findById(depId).ifPresent(depTask -> {
                if (depTask.getEndDate() != null && startDate.isBefore(depTask.getEndDate())) {
                    dto.setAtRisk(true);
                    dto.setAtRiskReason(String.format(
                            "Start date (%s) is before dependency '%s' end date (%s)",
                            startDate, depTask.getTitle(), depTask.getEndDate()));
                }
            });
        }
    }
}
