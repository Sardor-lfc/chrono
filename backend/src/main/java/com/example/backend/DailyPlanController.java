package com.example.backend;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/daily-plans")
@CrossOrigin(origins = "${FRONTEND_URL:http://localhost:3000}")
public class DailyPlanController {

    private static final Logger logger = LoggerFactory.getLogger(DailyPlanController.class);

    private final DailyPlanRepository dailyPlanRepository;
    private final TaskEntryRepository taskEntryRepository;
    private final ProjectEntryRepository projectEntryRepository;
    private final TeamMemberRepository teamMemberRepository;

    public DailyPlanController(
            DailyPlanRepository dailyPlanRepository,
            TaskEntryRepository taskEntryRepository,
            ProjectEntryRepository projectEntryRepository,
            TeamMemberRepository teamMemberRepository) {
        this.dailyPlanRepository = dailyPlanRepository;
        this.taskEntryRepository = taskEntryRepository;
        this.projectEntryRepository = projectEntryRepository;
        this.teamMemberRepository = teamMemberRepository;
    }

    @GetMapping("/context")
    public ResponseEntity<Map<String, Object>> getPlanContext() {
        try {
            List<TaskEntry> tasks = taskEntryRepository.findAll();
            List<ProjectEntry> projects = projectEntryRepository.findAll();
            List<TeamMember> team = teamMemberRepository.findAll();

            List<Map<String, Object>> taskList = tasks.stream().map(t -> {
                Map<String, Object> m = new HashMap<>();
                m.put("id", t.getId());
                m.put("taskName", t.getTaskName());
                m.put("project", t.getProject());
                m.put("status", t.getStatus());
                m.put("hoursToSpend", t.getHoursToSpend());
                m.put("budgetHours", t.getBudgetHours());
                m.put("team", t.getTeam());
                return m;
            }).collect(Collectors.toList());

            List<Map<String, Object>> projectList = projects.stream().map(p -> {
                Map<String, Object> m = new HashMap<>();
                m.put("id", p.getId());
                m.put("name", p.getName());
                m.put("status", p.getStatus());
                m.put("budgetHours", p.getBudgetHours());
                m.put("timeSpent", p.getTimeSpent());
                m.put("budgetUsed", p.getBudgetUsed());
                return m;
            }).collect(Collectors.toList());

            List<Map<String, Object>> teamList = team.stream().map(tm -> {
                Map<String, Object> m = new HashMap<>();
                m.put("id", tm.getId());
                m.put("firstName", tm.getFirstName());
                m.put("workload", tm.getWorkload());
                m.put("hoursToday", tm.getHoursToday());
                m.put("currentTask", tm.getCurrentTask());
                return m;
            }).collect(Collectors.toList());

            Map<String, Object> context = new HashMap<>();
            context.put("tasks", taskList);
            context.put("projects", projectList);
            context.put("team", teamList);

            logger.info("Fetched plan context: {} tasks, {} projects, {} team members",
                    taskList.size(), projectList.size(), teamList.size());

            return ResponseEntity.ok(context);
        } catch (Exception e) {
            logger.error("Error fetching plan context: {}", e.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping
    public ResponseEntity<DailyPlanDTO> createPlan(@RequestBody DailyPlanDTO planDTO) {
        try {
            DailyPlan plan = new DailyPlan();
            plan.setUserId(planDTO.getUserId() != null ? planDTO.getUserId() : "default");
            plan.setPlanDate(planDTO.getPlanDate() != null ? planDTO.getPlanDate() : LocalDate.now());
            plan.setSummary(planDTO.getSummary());
            plan.setTotalPlannedHours(planDTO.getTotalPlannedHours());
            plan.setStatus(planDTO.getStatus() != null ? planDTO.getStatus() : "generated");

            if (planDTO.getBlocks() != null) {
                for (DailyPlanBlockDTO blockDTO : planDTO.getBlocks()) {
                    DailyPlanBlock block = convertBlockToEntity(blockDTO);
                    plan.addBlock(block);
                }
            }

            DailyPlan saved = dailyPlanRepository.save(plan);
            logger.info("Created daily plan with ID: {}", saved.getId());
            return ResponseEntity.ok(convertToDTO(saved));
        } catch (Exception e) {
            logger.error("Error creating daily plan: {}", e.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping
    public ResponseEntity<?> getPlan(
            @RequestParam(required = false) String date,
            @RequestParam(required = false, defaultValue = "default") String userId) {
        try {
            if (date != null) {
                LocalDate planDate = LocalDate.parse(date);
                Optional<DailyPlan> plan = dailyPlanRepository.findByUserIdAndPlanDate(userId, planDate);
                if (plan.isPresent()) {
                    return ResponseEntity.ok(convertToDTO(plan.get()));
                }
                return ResponseEntity.ok(null);
            }

            List<DailyPlanDTO> plans = dailyPlanRepository.findByUserIdOrderByCreatedAtDesc(userId)
                    .stream()
                    .map(this::convertToDTO)
                    .collect(Collectors.toList());
            return ResponseEntity.ok(plans);
        } catch (Exception e) {
            logger.error("Error fetching daily plan: {}", e.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<DailyPlanDTO> updatePlan(@PathVariable Long id, @RequestBody DailyPlanDTO planDTO) {
        try {
            Optional<DailyPlan> existing = dailyPlanRepository.findById(id);
            if (existing.isEmpty()) {
                return ResponseEntity.notFound().build();
            }

            DailyPlan plan = existing.get();
            if (planDTO.getSummary() != null) plan.setSummary(planDTO.getSummary());
            if (planDTO.getStatus() != null) plan.setStatus(planDTO.getStatus());
            if (planDTO.getTotalPlannedHours() != null) plan.setTotalPlannedHours(planDTO.getTotalPlannedHours());

            if (planDTO.getBlocks() != null) {
                plan.getBlocks().clear();
                for (DailyPlanBlockDTO blockDTO : planDTO.getBlocks()) {
                    DailyPlanBlock block = convertBlockToEntity(blockDTO);
                    plan.addBlock(block);
                }
            }

            DailyPlan saved = dailyPlanRepository.save(plan);
            logger.info("Updated daily plan ID: {}", id);
            return ResponseEntity.ok(convertToDTO(saved));
        } catch (Exception e) {
            logger.error("Error updating daily plan: {}", e.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deletePlan(@PathVariable Long id) {
        try {
            if (dailyPlanRepository.existsById(id)) {
                dailyPlanRepository.deleteById(id);
                logger.info("Deleted daily plan ID: {}", id);
                return ResponseEntity.ok("Daily plan deleted");
            }
            return ResponseEntity.notFound().build();
        } catch (Exception e) {
            logger.error("Error deleting daily plan: {}", e.getMessage());
            return ResponseEntity.badRequest().build();
        }
    }

    private DailyPlanDTO convertToDTO(DailyPlan entity) {
        DailyPlanDTO dto = new DailyPlanDTO();
        dto.setId(entity.getId());
        dto.setUserId(entity.getUserId());
        dto.setPlanDate(entity.getPlanDate());
        dto.setSummary(entity.getSummary());
        dto.setTotalPlannedHours(entity.getTotalPlannedHours());
        dto.setStatus(entity.getStatus());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        dto.setBlocks(entity.getBlocks().stream()
                .map(this::convertBlockToDTO)
                .collect(Collectors.toList()));
        return dto;
    }

    private DailyPlanBlockDTO convertBlockToDTO(DailyPlanBlock entity) {
        DailyPlanBlockDTO dto = new DailyPlanBlockDTO();
        dto.setId(entity.getId());
        dto.setTaskId(entity.getTaskId());
        dto.setTaskName(entity.getTaskName());
        dto.setProject(entity.getProject());
        dto.setStartTime(entity.getStartTime());
        dto.setEndTime(entity.getEndTime());
        dto.setEstimatedHours(entity.getEstimatedHours());
        dto.setPriority(entity.getPriority());
        dto.setReason(entity.getReason());
        dto.setSortOrder(entity.getSortOrder());
        return dto;
    }

    private DailyPlanBlock convertBlockToEntity(DailyPlanBlockDTO dto) {
        DailyPlanBlock block = new DailyPlanBlock();
        block.setTaskId(dto.getTaskId());
        block.setTaskName(dto.getTaskName());
        block.setProject(dto.getProject());
        block.setStartTime(dto.getStartTime());
        block.setEndTime(dto.getEndTime());
        block.setEstimatedHours(dto.getEstimatedHours());
        block.setPriority(dto.getPriority() != null ? dto.getPriority() : "medium");
        block.setReason(dto.getReason());
        block.setSortOrder(dto.getSortOrder() != null ? dto.getSortOrder() : 0);
        return block;
    }
}
