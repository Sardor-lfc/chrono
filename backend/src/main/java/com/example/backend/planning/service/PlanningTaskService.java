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

    @Transactional(readOnly = true)
    public List<PlanningTaskDTO> getTasksByProject(String userEmail, Long projectId) {
        List<PlanningTask> allTasks = taskRepository.findByUserEmailAndProjectIdOrderByOrderIndexAsc(userEmail, projectId);

        Map<Long, List<PlanningTask>> childrenMap = new HashMap<>();
        List<PlanningTask> rootTasks = new ArrayList<>();

        for (PlanningTask task : allTasks) {
            if (task.getParentTaskId() == null) {
                rootTasks.add(task);
            } else {
                childrenMap.computeIfAbsent(task.getParentTaskId(), k -> new ArrayList<>()).add(task);
            }
        }

        return rootTasks.stream()
                .map(task -> convertToDTO(task, childrenMap))
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<PlanningTaskDTO> getTasksByProjectFlat(String userEmail, Long projectId) {
        List<PlanningTask> tasks = taskRepository.findByUserEmailAndProjectIdOrderByOrderIndexAsc(userEmail, projectId);
        return tasks.stream()
                .map(this::convertToFlatDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<PlanningTaskDTO> getAllTasks(String userEmail, String status, String source) {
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
            tasks = taskRepository.findByUserEmailAndStatusAndSourceOrderByCreatedAtDesc(userEmail, taskStatus, taskSource);
        } else if (taskStatus != null) {
            tasks = taskRepository.findByUserEmailAndStatusOrderByCreatedAtDesc(userEmail, taskStatus);
        } else if (taskSource != null) {
            tasks = taskRepository.findByUserEmailAndSourceOrderByCreatedAtDesc(userEmail, taskSource);
        } else {
            tasks = taskRepository.findByUserEmailOrderByCreatedAtDesc(userEmail);
        }

        return tasks.stream()
                .map(this::convertToFlatDTOWithProjectName)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public PlanningTaskDTO getTask(String userEmail, Long taskId) {
        PlanningTask task = taskRepository.findByIdAndUserEmail(taskId, userEmail)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND));

        List<PlanningTask> children = taskRepository.findByParentTaskIdOrderByOrderIndexAsc(taskId);
        Map<Long, List<PlanningTask>> childrenMap = new HashMap<>();
        childrenMap.put(taskId, children);

        return convertToDTO(task, childrenMap);
    }

    @Transactional
    public PlanningTaskDTO createTask(String userEmail, CreatePlanningTaskRequest request) {
        logger.info("Creating task: {} for user: {}", request.getTitle(), userEmail);

        if (request.getProjectId() != null) {
            if (!projectRepository.existsByIdAndUserEmail(request.getProjectId(), userEmail)) {
                throw new PlanningTaskException(ErrorCode.PROJECT_NOT_FOUND);
            }
        }

        if (request.getParentTaskId() != null) {
            PlanningTask parent = taskRepository.findByIdAndUserEmail(request.getParentTaskId(), userEmail)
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
        task.setUserEmail(userEmail);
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

        if (request.getOrderIndex() != null) {
            task.setOrderIndex(request.getOrderIndex());
        } else if (request.getParentTaskId() != null) {
            Integer maxIndex = taskRepository.findMaxOrderIndexByParentTaskId(request.getParentTaskId());
            task.setOrderIndex(maxIndex + 1);
        } else if (request.getProjectId() != null) {
            Integer maxIndex = taskRepository.findMaxOrderIndexByProjectIdAndParentNull(request.getProjectId());
            task.setOrderIndex(maxIndex + 1);
        } else {
            Integer maxIndex = taskRepository.findMaxOrderIndexByUserEmailAndProjectNullAndParentNull(userEmail);
            task.setOrderIndex(maxIndex + 1);
        }

        task = taskRepository.save(task);

        if (request.getDependsOnIds() != null && !request.getDependsOnIds().isEmpty()) {
            addDependencies(task, request.getDependsOnIds());
        }

        logger.info("Created task with ID: {}", task.getId());
        return convertToFlatDTO(task);
    }

    @Transactional
    public PlanningTaskDTO updateTask(String userEmail, Long taskId, UpdatePlanningTaskRequest request) {
        PlanningTask task = taskRepository.findByIdAndUserEmail(taskId, userEmail)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND));

        if (request.getParentTaskId() != null && !request.getParentTaskId().equals(task.getParentTaskId())) {
            validateParentChange(task, request.getParentTaskId());
            task.setParentTaskId(request.getParentTaskId());
        }

        if (request.getTitle() != null) task.setTitle(request.getTitle());
        if (request.getDescription() != null) task.setDescription(request.getDescription());
        if (request.getStatus() != null) task.setStatus(request.getStatus());
        if (request.getStartDate() != null) task.setStartDate(request.getStartDate());
        if (request.getEndDate() != null) task.setEndDate(request.getEndDate());
        if (request.getEstimatedHours() != null) task.setEstimatedHours(request.getEstimatedHours());
        if (request.getAssigneeId() != null) task.setAssigneeId(request.getAssigneeId());
        if (request.getAssigneeName() != null) task.setAssigneeName(request.getAssigneeName());
        if (request.getOrderIndex() != null) task.setOrderIndex(request.getOrderIndex());

        task.setUpdatedAt(LocalDateTime.now());
        task = taskRepository.save(task);

        if (request.getDependsOnIds() != null) {
            updateDependencies(task, request.getDependsOnIds());
        }

        return convertToFlatDTO(task);
    }

    @Transactional
    public void deleteTask(String userEmail, Long taskId) {
        PlanningTask task = taskRepository.findByIdAndUserEmail(taskId, userEmail)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND));

        if (taskRepository.existsByParentTaskId(taskId)) {
            throw new PlanningTaskException(ErrorCode.HAS_CHILDREN);
        }

        List<Long> dependentIds = dependencyRepository.findDependentIdsByTaskId(taskId);
        if (!dependentIds.isEmpty()) {
            throw new PlanningTaskException(ErrorCode.HAS_DEPENDENTS,
                    "Cannot delete task. The following tasks depend on it: " + dependentIds);
        }

        dependencyRepository.deleteByDependentTaskId(taskId);
        taskRepository.delete(task);
    }

    @Transactional
    public void addDependency(String userEmail, Long dependentTaskId, Long dependsOnTaskId) {
        // verify the user owns both tasks
        taskRepository.findByIdAndUserEmail(dependentTaskId, userEmail)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND, "Dependent task not found"));
        taskRepository.findByIdAndUserEmail(dependsOnTaskId, userEmail)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND, "Dependency task not found"));

        addDependencyInternal(dependentTaskId, dependsOnTaskId);
    }

    @Transactional
    public void removeDependency(String userEmail, Long dependentTaskId, Long dependsOnTaskId) {
        taskRepository.findByIdAndUserEmail(dependentTaskId, userEmail)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND));

        dependencyRepository.findByDependentTaskIdAndDependsOnTaskId(dependentTaskId, dependsOnTaskId)
                .ifPresent(dependencyRepository::delete);
    }

    @Transactional
    public void reorderTasks(String userEmail, ReorderTasksRequest request) {
        for (ReorderTasksRequest.TaskOrderItem item : request.getTaskOrder()) {
            taskRepository.findByIdAndUserEmail(item.getTaskId(), userEmail).ifPresent(task -> {
                task.setOrderIndex(item.getOrderIndex());
                task.setUpdatedAt(LocalDateTime.now());
                taskRepository.save(task);
            });
        }
    }

    @Transactional
    public PlanningTaskDTO logTime(String userEmail, Long taskId, Double hours) {
        PlanningTask task = taskRepository.findByIdAndUserEmail(taskId, userEmail)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND));

        Double currentLogged = task.getLoggedHours() != null ? task.getLoggedHours() : 0.0;
        task.setLoggedHours(currentLogged + hours);
        task.setUpdatedAt(LocalDateTime.now());

        task = taskRepository.save(task);
        return convertToFlatDTO(task);
    }

    // ========== internal helpers ==========

    private void addDependencies(PlanningTask task, List<Long> dependsOnIds) {
        for (Long dependsOnId : dependsOnIds) {
            try {
                addDependencyInternal(task.getId(), dependsOnId);
            } catch (PlanningTaskException e) {
                logger.warn("Failed to add dependency {} -> {}: {}", task.getId(), dependsOnId, e.getMessage());
            }
        }
    }

    private void addDependencyInternal(Long dependentTaskId, Long dependsOnTaskId) {
        if (dependentTaskId.equals(dependsOnTaskId)) {
            throw new PlanningTaskException(ErrorCode.SELF_DEPENDENCY);
        }

        PlanningTask dependentTask = taskRepository.findById(dependentTaskId)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND));
        PlanningTask dependsOnTask = taskRepository.findById(dependsOnTaskId)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.TASK_NOT_FOUND));

        if (dependentTask.getProjectId() != null && dependsOnTask.getProjectId() != null
                && !dependentTask.getProjectId().equals(dependsOnTask.getProjectId())) {
            throw new PlanningTaskException(ErrorCode.CROSS_PROJECT_DEPENDENCY);
        }

        if (dependencyRepository.existsByDependentTaskIdAndDependsOnTaskId(dependentTaskId, dependsOnTaskId)) {
            return;
        }

        if (wouldCreateCycle(dependentTaskId, dependsOnTaskId)) {
            throw new PlanningTaskException(ErrorCode.CIRCULAR_DEPENDENCY);
        }

        TaskDependency dependency = new TaskDependency(dependentTask, dependsOnTask);
        dependencyRepository.save(dependency);
    }

    private void updateDependencies(PlanningTask task, List<Long> newDependsOnIds) {
        List<Long> currentDependsOnIds = dependencyRepository.findDependsOnIdsByTaskId(task.getId());

        for (Long currentId : currentDependsOnIds) {
            if (!newDependsOnIds.contains(currentId)) {
                dependencyRepository.findByDependentTaskIdAndDependsOnTaskId(task.getId(), currentId)
                        .ifPresent(dependencyRepository::delete);
            }
        }

        for (Long newId : newDependsOnIds) {
            if (!currentDependsOnIds.contains(newId)) {
                addDependencyInternal(task.getId(), newId);
            }
        }
    }

    private void validateParentChange(PlanningTask task, Long newParentId) {
        if (newParentId == null) return;

        PlanningTask newParent = taskRepository.findById(newParentId)
                .orElseThrow(() -> new PlanningTaskException(ErrorCode.PARENT_NOT_FOUND));

        if (newParent.getProjectId() != null && task.getProjectId() != null
                && !newParent.getProjectId().equals(task.getProjectId())) {
            throw new PlanningTaskException(ErrorCode.INVALID_PARENT);
        }

        if (newParentId.equals(task.getId())) {
            throw new PlanningTaskException(ErrorCode.INVALID_PARENT, "A task cannot be its own parent");
        }

        if (isDescendant(newParentId, task.getId())) {
            throw new PlanningTaskException(ErrorCode.INVALID_PARENT, "Cannot move a task under its own descendant");
        }
    }

    private boolean isDescendant(Long taskId, Long ancestorId) {
        List<PlanningTask> children = taskRepository.findByParentTaskIdOrderByOrderIndexAsc(ancestorId);
        for (PlanningTask child : children) {
            if (child.getId().equals(taskId)) return true;
            if (isDescendant(taskId, child.getId())) return true;
        }
        return false;
    }

    private boolean wouldCreateCycle(Long dependentTaskId, Long dependsOnTaskId) {
        Set<Long> visited = new HashSet<>();
        Queue<Long> queue = new LinkedList<>();
        queue.add(dependsOnTaskId);

        while (!queue.isEmpty()) {
            Long current = queue.poll();
            if (current.equals(dependentTaskId)) return true;
            if (visited.contains(current)) continue;
            visited.add(current);
            queue.addAll(dependencyRepository.findDependsOnIdsByTaskId(current));
        }

        return false;
    }

    private PlanningTaskDTO convertToDTO(PlanningTask task, Map<Long, List<PlanningTask>> childrenMap) {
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
