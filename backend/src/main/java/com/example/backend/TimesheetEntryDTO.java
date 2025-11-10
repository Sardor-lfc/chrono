package com.example.backend;

import java.time.LocalDate;

public class TimesheetEntryDTO {
    private Long id;
    private LocalDate date;
    private Double hours;
    private String task;

    // Constructors
    public TimesheetEntryDTO() {
    }

    public TimesheetEntryDTO(Long id, LocalDate date, Double hours, String task) {
        this.id = id;
        this.date = date;
        this.hours = hours;
        this.task = task;
    }

    // Convert from entity
    public static TimesheetEntryDTO fromEntity(TimesheetEntry entry) {
        return new TimesheetEntryDTO(
            entry.getId(),
            entry.getDate(),
            entry.getHours(),
            entry.getTask()
        );
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public LocalDate getDate() {
        return date;
    }

    public void setDate(LocalDate date) {
        this.date = date;
    }

    public Double getHours() {
        return hours;
    }

    public void setHours(Double hours) {
        this.hours = hours;
    }

    public String getTask() {
        return task;
    }

    public void setTask(String task) {
        this.task = task;
    }
}
