package com.example.backend;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter
public class ProjectStatusConverter implements AttributeConverter<ProjectStatus, String> {

    @Override
    public String convertToDatabaseColumn(ProjectStatus status) {
        return status == null ? null : status.wire();
    }

    @Override
    public ProjectStatus convertToEntityAttribute(String value) {
        return ProjectStatus.fromWire(value);
    }
}
