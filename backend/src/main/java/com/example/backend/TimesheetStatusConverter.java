package com.example.backend;

import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;

@Converter
public class TimesheetStatusConverter implements AttributeConverter<TimesheetStatus, String> {

    @Override
    public String convertToDatabaseColumn(TimesheetStatus status) {
        return status == null ? null : status.wire();
    }

    @Override
    public TimesheetStatus convertToEntityAttribute(String value) {
        return TimesheetStatus.fromWire(value);
    }
}
