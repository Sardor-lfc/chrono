package com.example.backend;

import org.springframework.stereotype.Component;

import java.util.stream.Collectors;

@Component
public class DailyPlanMapper {

    public DailyPlanDTO toDto(DailyPlan entity) {
        DailyPlanDTO dto = new DailyPlanDTO();
        dto.setId(entity.getId());
        dto.setUserEmail(entity.getUserEmail());
        dto.setPlanDate(entity.getPlanDate());
        dto.setSummary(entity.getSummary());
        dto.setTotalPlannedHours(entity.getTotalPlannedHours());
        dto.setStatus(entity.getStatus());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        dto.setBlocks(entity.getBlocks().stream()
                .map(this::toDto)
                .collect(Collectors.toList()));
        return dto;
    }

    public DailyPlanBlockDTO toDto(DailyPlanBlock entity) {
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

    public DailyPlanBlock toEntity(DailyPlanBlockDTO dto) {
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
