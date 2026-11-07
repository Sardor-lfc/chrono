package com.example.backend;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

// blocks are lazy and open-in-view is off, so everything is mapped to DTOs inside the transaction
@Service
@Transactional
public class DailyPlanService {

    private final DailyPlanRepository plans;
    private final DailyPlanMapper mapper;
    private final TaskEntryService tasks;
    private final ProjectService projects;
    private final TeamMemberService members;

    public DailyPlanService(DailyPlanRepository plans,
                            DailyPlanMapper mapper,
                            TaskEntryService tasks,
                            ProjectService projects,
                            TeamMemberService members) {
        this.plans = plans;
        this.mapper = mapper;
        this.tasks = tasks;
        this.projects = projects;
        this.members = members;
    }

    // what the planner prompt needs to know about the user's current work
    @Transactional(readOnly = true)
    public Map<String, Object> context(String userEmail) {
        List<Map<String, Object>> taskList = tasks.list(userEmail, null, null).stream().map(t -> {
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

        List<Map<String, Object>> projectList = projects.listFiltered(userEmail, null, null).stream().map(p -> {
            Map<String, Object> m = new HashMap<>();
            m.put("id", p.getId());
            m.put("name", p.getName());
            m.put("status", p.getStatus() != null ? p.getStatus().wire() : null);
            m.put("budgetHours", p.getBudgetHours());
            m.put("timeSpent", p.getTimeSpent());
            m.put("budgetUsed", p.getBudgetUsed());
            return m;
        }).collect(Collectors.toList());

        TeamMember self = members.findByEmail(userEmail);
        List<Map<String, Object>> teamList = self == null ? List.of() : List.of(teamContext(self));

        Map<String, Object> context = new HashMap<>();
        context.put("tasks", taskList);
        context.put("projects", projectList);
        context.put("team", teamList);
        return context;
    }

    public DailyPlanDTO create(DailyPlanDTO dto, String userEmail) {
        DailyPlan plan = new DailyPlan();
        plan.setUserEmail(userEmail);
        plan.setPlanDate(dto.getPlanDate() != null ? dto.getPlanDate() : LocalDate.now());
        plan.setSummary(dto.getSummary());
        plan.setTotalPlannedHours(dto.getTotalPlannedHours());
        plan.setStatus(dto.getStatus() != null ? dto.getStatus() : "generated");
        replaceBlocks(plan, dto);
        return mapper.toDto(plans.save(plan));
    }

    @Transactional(readOnly = true)
    public Optional<DailyPlanDTO> findForDate(String userEmail, LocalDate date) {
        return plans.findByUserEmailAndPlanDate(userEmail, date).map(mapper::toDto);
    }

    @Transactional(readOnly = true)
    public List<DailyPlanDTO> listFor(String userEmail) {
        return plans.findByUserEmailOrderByCreatedAtDesc(userEmail).stream()
                .map(mapper::toDto)
                .collect(Collectors.toList());
    }

    public Optional<DailyPlanDTO> update(Long id, DailyPlanDTO dto, String userEmail) {
        return plans.findByIdAndUserEmail(id, userEmail).map(plan -> {
            if (dto.getSummary() != null) plan.setSummary(dto.getSummary());
            if (dto.getStatus() != null) plan.setStatus(dto.getStatus());
            if (dto.getTotalPlannedHours() != null) plan.setTotalPlannedHours(dto.getTotalPlannedHours());
            replaceBlocks(plan, dto);
            return mapper.toDto(plans.save(plan));
        });
    }

    public boolean delete(Long id, String userEmail) {
        if (!plans.existsByIdAndUserEmail(id, userEmail)) return false;
        plans.deleteById(id);
        return true;
    }

    private void replaceBlocks(DailyPlan plan, DailyPlanDTO dto) {
        if (dto.getBlocks() == null) return;
        plan.getBlocks().clear();
        dto.getBlocks().forEach(block -> plan.addBlock(mapper.toEntity(block)));
    }

    private Map<String, Object> teamContext(TeamMember tm) {
        Map<String, Object> m = new HashMap<>();
        m.put("id", tm.getId());
        m.put("firstName", tm.getFirstName());
        m.put("workload", tm.getWorkload());
        m.put("hoursToday", tm.getHoursToday());
        m.put("currentTask", tm.getCurrentTask());
        return m;
    }
}
