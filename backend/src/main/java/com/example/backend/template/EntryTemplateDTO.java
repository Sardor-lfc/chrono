package com.example.backend.template;

import java.util.List;

public record EntryTemplateDTO(
        Long id,
        String name,
        String category,
        String projectName,
        String clientName,
        String description,
        boolean billable,
        String startTime,
        String endTime,
        List<String> repeatDays) {

    public static EntryTemplateDTO from(EntryTemplate t) {
        List<String> days = t.days().stream().sorted().map(Enum::name).toList();
        return new EntryTemplateDTO(t.getId(), t.getName(), t.getCategory(), t.getProjectName(),
                t.getClientName(), t.getDescription(), t.isBillable(), t.getStartTime(), t.getEndTime(), days);
    }
}
