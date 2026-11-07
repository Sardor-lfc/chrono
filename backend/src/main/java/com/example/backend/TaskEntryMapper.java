package com.example.backend;

import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class TaskEntryMapper {

    public TaskEntryDTO toDto(TaskEntry entity) {
        TaskEntryDTO dto = new TaskEntryDTO();
        dto.setId(entity.getId());
        dto.setTaskName(entity.getTaskName());
        dto.setHoursToSpend(entity.getHoursToSpend());
        dto.setBudgetHours(entity.getBudgetHours());
        dto.setProject(entity.getProject());
        dto.setTeam(entity.getTeam());
        dto.setStatus(entity.getStatus());
        dto.setDescription(entity.getDescription());
        dto.setStartTime(entity.getStartTime());
        dto.setEndTime(entity.getEndTime());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        if (entity.getEntryDate() != null) {
            dto.setEntryDate(entity.getEntryDate().toString());
        }
        return dto;
    }

    public TaskEntry toEntity(TaskEntryDTO dto) {
        TaskEntry entity = new TaskEntry();
        entity.setId(dto.getId());
        entity.setTaskName(dto.getTaskName());
        entity.setHoursToSpend(dto.getHoursToSpend());
        entity.setBudgetHours(dto.getBudgetHours());
        entity.setProject(dto.getProject());
        entity.setTeam(dto.getTeam());
        entity.setStatus(dto.getStatus());
        entity.setDescription(dto.getDescription());
        entity.setStartTime(dto.getStartTime());
        entity.setEndTime(dto.getEndTime());
        if (dto.getEntryDate() != null && !dto.getEntryDate().isEmpty()) {
            entity.setEntryDate(LocalDate.parse(dto.getEntryDate()));
        }
        // the constructor already stamps both, only take them from the request if it sent them
        if (dto.getCreatedAt() != null) entity.setCreatedAt(dto.getCreatedAt());
        if (dto.getUpdatedAt() != null) entity.setUpdatedAt(dto.getUpdatedAt());
        return entity;
    }
}
