package com.example.backend.planning.service;

import com.example.backend.ProjectEntry;
import com.example.backend.ProjectEntryRepository;
import com.example.backend.planning.PlanningTask;
import com.example.backend.planning.TaskDependency;
import com.example.backend.planning.TaskSource;
import com.example.backend.planning.TaskStatus;
import com.example.backend.planning.dto.*;
import com.example.backend.planning.exception.PlanningTaskException;
import com.example.backend.planning.exception.PlanningTaskException.ErrorCode;
import com.example.backend.planning.repository.PlanningTaskRepository;
import com.example.backend.planning.repository.TaskDependencyRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class PlanningTaskService {

    private static final Logger logger = LoggerFactory.getLogger(PlanningTaskService.class);

    private final PlanningTaskRepository taskRepository;
    private final TaskDependencyRepository dependencyRepository;
    private final ProjectEntryRepository projectRepository;

    public PlanningTaskService(
            PlanningTaskRepository taskRepository,
            TaskDependencyRepository dependencyRepository,
            ProjectEntryRepository projectRepository) {
        this.taskRepository = taskRepository;
        this.dependencyRepository = dependencyRepository;
        this.projectRepository = projectRepository;
    }

    /**
     * Get all tasks for a project as a hierarchical structure.
     */
    @Transactional(readOnly = true)
    public List<PlanningTaskDTO> getTasksByProject(Long projectId) {
        logger.info("Fetching tasks for project: {}", projectId);

        // Get all tasks for the project
        List<PlanningTask> allTasks = taskRepository.findByProjectIdOrderByOrderIndexAsc(projectId);

        // Build hierarchy
        Map<Long, List<PlanningTask>> childrenMap = new HashMap<>();
        List<PlanningTask> rootTasks = new ArrayList<>();

        for (PlanningTask task : allTasks) {
            if (task.getParentTaskId() == null) {
                rootTasks.add(task);
            } else {
                childrenMap.computeIfAbsent(task.getParentTaskId(), k -> new ArrayList<>()).add(task);
            }
        }

        // Convert to DTOs with hierarchy
        return rootTasks.stream()
                .map(task -> convertToDTO(task, childrenMap))
                .collect(Collectors.toList());
    }

    /**
     * Get all tasks for a project as a flat list (useful for dependency selection).
     */
    @Transactional(readOnly = true)
    public List<PlanningTaskDTO> getTasksByProjectFlat(Long projectId) {
        List<PlanningTask> tasks = taskRepository.findByProjectIdOrderByOrderIndexAsc(projectId);
        return tasks.stream()
                .map(this::convertToFlatDTO)
                .collect(Collectors.toList());
    }

    /**
     * Get all tasks across all projects (for the /Tasks page).
     * Supports optional filtering by status and source.
     */
    @Transactional(readOnly = true)
    public List<PlanningTaskDTO> getAllTasks(String status, String source) {
        List<PlanningTask> tasks;

        TaskStatus taskStatus = null;
        TaskSource taskSource = null;

        if (status != null && !status.isBlank()) {
            try { taskStatus = TaskStatus.valueOf(status); } catch (IllegalArgumentException ignored) {}
        }
        if (source != null && !source.isBlank()) {
            try { taskSource = TaskSource.valueOf(source); } catch (IllegalArgumentException ignored) {}
        }

        if (taskStatus != null && taskSource != null) {
            tasks = taskRepository.findByStatusAndSourceOrderByCreatedAtDesc(taskStatus, taskSource);
        } else if (taskStatus != null) {
            tasks = taskRepository.findByStatusOrderByCreatedAtDesc(taskStatus);
        } else if (taskSource != null) {
            tasks = taskRepository.findBySourceOrderByCreatedAtDesc(taskSource);
        } else {
            tasks = taskRepository.findAllByOrderByCreatedAtDesc();
        }

        return tasks.stream()
                .map(this::convertToFlatDTOWithProjectName)
                .collect(Collectors.toList());
    }

    /**
     * Get a single task by ID.
     */
    @Transactional(readOnly = true)
    public PlanningTaskDTO getTask(Long taskId) {
        PlanningTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND));

        // Get children for this task
        List<PlanningTask> children = taskRepository.findByParentTaskIdOrderByOrderIndexAsc(taskId);
        Map<Long, List<PlanningTask>> childrenMap = new HashMap<>();
        childrenMap.put(taskId, children);

        return convertToDTO(task, childrenMap);
    }

    /**
     * Create a new task.
     */
    @Transactional
    public PlanningTaskDTO createTask(CreatePlanningTaskRequest request) {
        logger.info("Creating task: {} for project: {}", request.getTitle(), request.getProjectId());

        // Validate project exists (only if projectId is provided)
        if (request.getProjectId() != null) {
            if (!projectRepository.existsById(request.getProjectId())) {
                throw new PlanningTaskException(ErrorCode.PROJECT_NOT_FOUND);
            }
        }

        // Validate parent task if provided
        if (request.getParentTaskId() != null) {
            PlanningTask parent = taskRepository.findById(request.getParentTaskId())
                    .orElseThrow(() -> new PlanningTaskException(ErrorCode.PARENT_NOT_FOUND));

            if (request.getProjectId() != null && !parent.getProjectId().equals(request.getProjectId())) {
                throw new PlanningTaskException(ErrorCode.INVALID_PARENT);
            }
        }

        PlanningTask task;
        if (request.getProjectId() != null) {
            task = new PlanningTask(request.getProjectId(), request.getTitle());
        } else {
            task = new PlanningTask(request.getTitle());
        }
        task.setParentTaskId(request.getParentTaskId());
        task.setDescription(request.getDescription());
        task.setStatus(request.getStatus() != null ? request.getStatus() : TaskStatus.TODO);
        task.setStartDate(request.getStartDate());
        task.setEndDate(request.getEndDate());
        task.setEstimatedHours(request.getEstimatedHours());
        task.setAssigneeId(request.getAssigneeId());
        task.setAssigneeName(request.getAssigneeName());
        task.setSource(request.getSource() != null ? request.getSource() : TaskSource.MANUAL);
        task.setTeam(request.getTeam());

        // Set order index
        if (request.getOrderIndex() != null) {
            task.setOrderIndex(request.getOrderIndex());
        } else if (request.getParentTaskId() != null) {
            Integer maxIndex = taskRepository.findMaxOrderIndexByParentTaskId(request.getParentTaskId());
            task.setOrderIndex(maxIndex + 1);
        } else if (request.getProjectId() != null) {
            Integer maxIndex = taskRepository.findMaxOrderIndexByProjectIdAndParentNull(request.getProjectId());
            task.setOrderIndex(maxIndex + 1);
        } else {
            Integer maxIndex = taskRepository.findMaxOrderIndexByProjectNullAndParentNull();
            task.setOrderIndex(maxIndex + 1);
        }

        task = taskRepository.save(task);

        // Add dependencies if provided
        if (request.getDependsOnIds() != null && !request.getDependsOnIds().isEmpty()) {
            addDependencies(task, request.getDependsOnIds());
        }

        logger.info("Created task with ID: {}", task.getId());
        return convertToFlatDTO(task);
    }

    /**
     * Update an existing task.
     */
    @Transactional
    public PlanningTaskDTO updateTask(Long taskId, UpdatePlanningTaskRequest request) {
        logger.info("Updating task: {}", taskId);

        PlanningTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND));

        // Update parent if changed
        if (request.getParentTaskId() != null && !request.getParentTaskId().equals(task.getParentTaskId())) {
            validateParentChange(task, request.getParentTaskId());
            task.setParentTaskId(request.getParentTaskId());
        }

        // Update other fields if provided
        if (request.getTitle() != null) {
            task.setTitle(request.getTitle());
        }
        if (request.getDescription() != null) {
            task.setDescription(request.getDescription());
        }
        if (request.getStatus() != null) {
            task.setStatus(request.getStatus());
        }
        if (request.getStartDate() != null) {
            task.setStartDate(request.getStartDate());
        }
        if (request.getEndDate() != null) {
            task.setEndDate(request.getEndDate());
        }
        if (request.getEstimatedHours() != null) {
            task.setEstimatedHours(request.getEstimatedHours());
        }
        if (request.getAssigneeId() != null) {
            task.setAssigneeId(request.getAssigneeId());
        }
        if (request.getAssigneeName() != null) {
            task.setAssigneeName(request.getAssigneeName());
        }
        if (request.getOrderIndex() != null) {
            task.setOrderIndex(request.getOrderIndex());
        }

        task.setUpdatedAt(LocalDateTime.now());
        task = taskRepository.save(task);

        // Update dependencies if provided
        if (request.getDependsOnIds() != null) {
            updateDependencies(task, request.getDependsOnIds());
        }

        return convertToFlatDTO(task);
    }

    /**
     * Delete a task.
     */
    @Transactional
    public void deleteTask(Long taskId) {
        logger.info("Deleting task: {}", taskId);

        PlanningTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND));

        // Check for children
        if (taskRepository.existsByParentTaskId(taskId)) {
            throw new PlanningTaskException(ErrorCode.HAS_CHILDREN);
        }

        // Check for dependents (tasks that depend on this one)
        List<Long> dependentIds = dependencyRepository.findDependentIdsByTaskId(taskId);
        if (!dependentIds.isEmpty()) {
            throw new PlanningTaskException(ErrorCode.HAS_DEPENDENTS,
                    "Cannot delete task. The following tasks depend on it: " + dependentIds);
        }

        // Delete dependencies where this task is the dependent
        dependencyRepository.deleteByDependentTaskId(taskId);

        // Delete the task
        taskRepository.delete(task);
        logger.info("Deleted task: {}", taskId);
    }

    /**
     * Add a dependency between two tasks.
     */
    @Transactional
    public void addDependency(Long dependentTaskId, Long dependsOnTaskId) {
        logger.info("Adding dependency: {} depends on {}", dependentTaskId, dependsOnTaskId);

        // Validate self-dependency
        if (dependentTaskId.equals(dependsOnTaskId)) {
            throw new PlanningTaskException(ErrorCode.SELF_DEPENDENCY);
        }

        PlanningTask dependentTask = taskRepository.findById(dependentTaskId)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND, "Dependent task not found"));

        PlanningTask dependsOnTask = taskRepository.findById(dependsOnTaskId)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND, "Dependency task not found"));

        // Validate same project (skip check if either has no project)
        if (dependentTask.getProjectId() != null && dependsOnTask.getProjectId() != null
                && !dependentTask.getProjectId().equals(dependsOnTask.getProjectId())) {
            throw new PlanningTaskException(ErrorCode.CROSS_PROJECT_DEPENDENCY);
        }

        // Check for existing dependency
        if (dependencyRepository.existsByDependentTaskIdAndDependsOnTaskId(dependentTaskId, dependsOnTaskId)) {
            return; // Already exists, no-op
        }

        // Check for circular dependency
        if (wouldCreateCycle(dependentTaskId, dependsOnTaskId)) {
            throw new PlanningTaskException(ErrorCode.CIRCULAR_DEPENDENCY);
        }

        // Create the dependency
        TaskDependency dependency = new TaskDependency(dependentTask, dependsOnTask);
        dependencyRepository.save(dependency);

        logger.info("Added dependency: {} depends on {}", dependentTaskId, dependsOnTaskId);
    }

    /**
     * Remove a dependency between two tasks.
     */
    @Transactional
    public void removeDependency(Long dependentTaskId, Long dependsOnTaskId) {
        logger.info("Removing dependency: {} depends on {}", dependentTaskId, dependsOnTaskId);

        dependencyRepository.findByDependentTaskIdAndDependsOnTaskId(dependentTaskId, dependsOnTaskId)
                .ifPresent(dependencyRepository::delete);
    }

    /**
     * Reorder tasks within a project or parent.
     */
    @Transactional
    public void reorderTasks(ReorderTasksRequest request) {
        for (ReorderTasksRequest.TaskOrderItem item : request.getTaskOrder()) {
            taskRepository.findById(item.getTaskId()).ifPresent(task -> {
                task.setOrderIndex(item.getOrderIndex());
                task.setUpdatedAt(LocalDateTime.now());
                taskRepository.save(task);
            });
        }
    }

    /**
     * Log time to a task.
     */
    @Transactional
    public PlanningTaskDTO logTime(Long taskId, Double hours) {
        PlanningTask task = taskRepository.findById(taskId)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND));

        Double currentLogged = task.getLoggedHours() != null ? task.getLoggedHours() : 0.0;
        task.setLoggedHours(currentLogged + hours);
        task.setUpdatedAt(LocalDateTime.now());

        task = taskRepository.save(task);
        return convertToFlatDTO(task);
    }

    // ========== Helper Methods ==========

    private void addDependencies(PlanningTask task, List<Long> dependsOnIds) {
        for (Long dependsOnId : dependsOnIds) {
            try {
                addDependency(task.getId(), dependsOnId);
            } catch (PlanningTaskException e) {
                logger.warn("Failed to add dependency {} -> {}: {}", task.getId(), dependsOnId, e.getMessage());
            }
        }
    }

    private void updateDependencies(PlanningTask task, List<Long> newDependsOnIds) {
        // Get current dependencies
        List<Long> currentDependsOnIds = dependencyRepository.findDependsOnIdsByTaskId(task.getId());

        // Remove dependencies that are no longer in the list
        for (Long currentId : currentDependsOnIds) {
            if (!newDependsOnIds.contains(currentId)) {
                removeDependency(task.getId(), currentId);
            }
        }

        // Add new dependencies
        for (Long newId : newDependsOnIds) {
            if (!currentDependsOnIds.contains(newId)) {
                addDependency(task.getId(), newId);
            }
        }
    }

    private void validateParentChange(PlanningTask task, Long newParentId) {
        if (newParentId == null) {
            return; // Moving to root is always valid
        }

        // Check parent exists
        PlanningTask newParent = taskRepository.findById(newParentId)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.PARENT_NOT_FOUND));

        // Check same project (skip if either has no project)
        if (newParent.getProjectId() != null && task.getProjectId() != null
                && !newParent.getProjectId().equals(task.getProjectId())) {
            throw new PlanningTaskException(ErrorCode.INVALID_PARENT);
        }

        // Check not setting parent to self
        if (newParentId.equals(task.getId())) {
            throw new PlanningTaskException(ErrorCode.INVALID_PARENT, "A task cannot be its own parent");
        }

        // Check not setting parent to a descendant (would create cycle)
        if (isDescendant(newParentId, task.getId())) {
            throw new PlanningTaskException(ErrorCode.INVALID_PARENT, "Cannot move a task under its own descendant");
        }
    }

    private boolean isDescendant(Long taskId, Long ancestorId) {
        // Check if taskId is a descendant of ancestorId
        List<PlanningTask> children = taskRepository.findByParentTaskIdOrderByOrderIndexAsc(ancestorId);
        for (PlanningTask child : children) {
            if (child.getId().equals(taskId)) {
                return true;
            }
            if (isDescendant(taskId, child.getId())) {
                return true;
            }
        }
        return false;
    }

    private boolean wouldCreateCycle(Long dependentTaskId, Long dependsOnTaskId) {
        // Check if dependsOnTask already depends (directly or indirectly) on dependentTask
        // This would create a cycle: A -> B -> A
        Set<Long> visited = new HashSet<>();
        Queue<Long> queue = new LinkedList<>();
        queue.add(dependsOnTaskId);

        while (!queue.isEmpty()) {
            Long current = queue.poll();
            if (current.equals(dependentTaskId)) {
                return true; // Found a path back to dependentTask
            }
            if (visited.contains(current)) {
                continue;
            }
            visited.add(current);

            // Get tasks that 'current' depends on
            List<Long> deps = dependencyRepository.findDependsOnIdsByTaskId(current);
            queue.addAll(deps);
        }

        return false;
    }

    private PlanningTaskDTO convertToDTO(PlanningTask task, Map<Long, List<PlanningTask>> childrenMap) {
        PlanningTaskDTO dto = convertToFlatDTO(task);

        // Add children recursively
        List<PlanningTask> children = childrenMap.get(task.getId());
        if (children != null && !children.isEmpty()) {
            List<PlanningTaskDTO> childDTOs = children.stream()
                    .map(child -> convertToDTO(child, childrenMap))
                    .collect(Collectors.toList());
            dto.setChildren(childDTOs);
            dto.setHasChildren(true);

            // Calculate rollups
            calculateRollups(dto, childDTOs);
        }

        return dto;
    }

    private PlanningTaskDTO convertToFlatDTOWithProjectName(PlanningTask task) {
        PlanningTaskDTO dto = convertToFlatDTO(task);
        if (task.getProjectId() != null) {
            projectRepository.findById(task.getProjectId())
                    .ifPresent(project -> dto.setProjectName(project.getName()));
        }
        return dto;
    }

    private PlanningTaskDTO convertToFlatDTO(PlanningTask task) {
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

        // Get dependencies
        List<Long> dependsOnIds = dependencyRepository.findDependsOnIdsByTaskId(task.getId());
        dto.setDependsOnIds(dependsOnIds);

        List<Long> dependentIds = dependencyRepository.findDependentIdsByTaskId(task.getId());
        dto.setDependentIds(dependentIds);

        // Calculate remaining hours
        Double est = task.getEstimatedHours() != null ? task.getEstimatedHours() : 0.0;
        Double logged = task.getLoggedHours() != null ? task.getLoggedHours() : 0.0;
        dto.setRemainingHours(Math.max(0, est - logged));

        // Check at-risk status (soft enforcement)
        checkAtRiskStatus(dto, dependsOnIds);

        // Check if has children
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
            // Use child's total (which includes its own children) if available
            Double childEstimated = child.getTotalEstimatedHours() != null
                    ? child.getTotalEstimatedHours()
                    : (child.getEstimatedHours() != null ? child.getEstimatedHours() : 0);
            Double childLogged = child.getTotalLoggedHours() != null
                    ? child.getTotalLoggedHours()
                    : (child.getLoggedHours() != null ? child.getLoggedHours() : 0);

            totalEstimated += childEstimated;
            totalLogged += childLogged;

            TaskStatus childStatus = child.getComputedStatus() != null ? child.getComputedStatus() : child.getStatus();
            if (childStatus == TaskStatus.BLOCKED) {
                hasBlocked = true;
            }
            if (childStatus == TaskStatus.IN_PROGRESS) {
                hasInProgress = true;
            }
            if (childStatus != TaskStatus.DONE) {
                allDone = false;
            }
        }

        parent.setTotalEstimatedHours(totalEstimated);
        parent.setTotalLoggedHours(totalLogged);
        parent.setRemainingHours(Math.max(0, totalEstimated - totalLogged));

        // Status rollup: BLOCKED > IN_PROGRESS > TODO > DONE
        if (hasBlocked) {
            parent.setComputedStatus(TaskStatus.BLOCKED);
        } else if (hasInProgress) {
            parent.setComputedStatus(TaskStatus.IN_PROGRESS);
        } else if (allDone) {
            parent.setComputedStatus(TaskStatus.DONE);
        } else {
            parent.setComputedStatus(TaskStatus.TODO);
        }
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
