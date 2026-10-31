package com.example.backend;

import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.ArrayList;

@Component
public class ProjectMapper {

    public ProjectDTO toDto(ProjectEntry e) {
        ProjectDTO dto = new ProjectDTO();
        dto.setId(e.getId());
        dto.setName(e.getName());
        dto.setBudgetHours(e.getBudgetHours());
        dto.setClient(e.getClient());
        dto.setTasks(new ArrayList<>(e.getProjectTaskNames()));
        dto.setHourlyRate(e.getHourlyRate());
        dto.setTeam(e.getTeam());
        dto.setStatus(e.getStatus() != null ? e.getStatus().wire() : null);
        dto.setLastActivity(e.getLastActivity());
        dto.setTimeSpent(e.getTimeSpent());
        dto.setBudgetUsed(e.getBudgetUsed());
        dto.setCreatedAt(e.getCreatedAt());
        dto.setUpdatedAt(e.getUpdatedAt());
        dto.setStartTime(e.getStartTime());
        dto.setEndTime(e.getEndTime());
        dto.setDescription(e.getDescription());
        if (e.getEntryDate() != null) {
            dto.setEntryDate(e.getEntryDate().toString());
        }
        return dto;
    }

    public ProjectEntry newFromDto(ProjectDTO dto) {
        ProjectEntry e = new ProjectEntry();
        applyDto(e, dto);
        return e;
    }

    public void applyDto(ProjectEntry target, ProjectDTO dto) {
        if (dto.getName() != null) target.setName(dto.getName());
        target.setBudgetHours(dto.getBudgetHours());
        target.setClient(dto.getClient());
        target.replaceTasks(dto.getTasks());
        target.setHourlyRate(dto.getHourlyRate());
        target.setTeam(dto.getTeam());
        applyStatus(target, dto.getStatus());
        if (dto.getTimeSpent() != null) target.setTimeSpent(dto.getTimeSpent());
        if (dto.getBudgetUsed() != null) target.setBudgetUsed(dto.getBudgetUsed());
        target.setStartTime(dto.getStartTime());
        target.setEndTime(dto.getEndTime());
        target.setDescription(dto.getDescription());
        if (dto.getEntryDate() != null && !dto.getEntryDate().isEmpty()) {
            target.setEntryDate(LocalDate.parse(dto.getEntryDate()));
        }
    }

    private void applyStatus(ProjectEntry target, String wire) {
        if (wire == null || wire.isBlank()) return;
        ProjectStatus next = ProjectStatus.fromWire(wire);
        if (next == target.getStatus()) return;
        if (next == ProjectStatus.COMPLETED) {
            target.complete();
        } else if (next == ProjectStatus.IN_PROGRESS) {
            target.reopen();
        }
    }
}
