package com.example.backend;

import com.example.backend.time.TimeMath;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class ActivityMapper {

    public ActivityDTO toDto(ActivityEntry entity) {
        ActivityDTO dto = new ActivityDTO();
        dto.setId(entity.getId());
        dto.setStartTime(entity.getStartTime());
        dto.setEndTime(entity.getEndTime());
        dto.setCategory(entity.getCategory());
        dto.setProjectName(entity.getProjectName());
        dto.setClientName(entity.getClientName());
        dto.setDescription(entity.getDescription());
        dto.setBillable(entity.isBillable());
        dto.setRateSnapshot(entity.getRateSnapshot());
        dto.setInvoiceId(entity.getInvoiceId());
        dto.setDurationHours(TimeMath.roundHours(entity.durationHours()));
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        if (entity.getEntryDate() != null) {
            dto.setEntryDate(entity.getEntryDate().toString());
        }
        return dto;
    }

    public ActivityEntry toEntity(ActivityDTO dto) {
        ActivityEntry entity = new ActivityEntry();
        entity.setId(dto.getId());
        entity.setStartTime(dto.getStartTime());
        entity.setEndTime(dto.getEndTime());
        entity.setCategory(dto.getCategory());
        entity.setProjectName(dto.getProjectName());
        entity.setClientName(dto.getClientName());
        entity.setDescription(dto.getDescription());
        entity.setBillable(Boolean.TRUE.equals(dto.getBillable()));
        entity.setRateSnapshot(dto.getRateSnapshot());
        if (dto.getEntryDate() != null && !dto.getEntryDate().isEmpty()) {
            entity.setEntryDate(LocalDate.parse(dto.getEntryDate()));
        }
        return entity;
    }
}
