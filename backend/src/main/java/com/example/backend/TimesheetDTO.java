package com.example.backend;

import java.util.List;
import java.util.stream.Collectors;

public class TimesheetDTO {
    private Long id;
    private String week;
    private Long projectId;
    private String projectName;
    private Double totalHours;
    private Double hourlyRate;
    private String status;
    private String submittedBy;
    private List<TimesheetEntryDTO> breakdown;

    // Constructors
    public TimesheetDTO() {
    }

    public TimesheetDTO(Long id, String week, Long projectId, String projectName, Double totalHours,
                        Double hourlyRate, String status, String submittedBy, List<TimesheetEntryDTO> breakdown) {
        this.id = id;
        this.week = week;
        this.projectId = projectId;
        this.projectName = projectName;
        this.totalHours = totalHours;
        this.hourlyRate = hourlyRate;
        this.status = status;
        this.submittedBy = submittedBy;
        this.breakdown = breakdown;
    }

    // Convert from entity
    public static TimesheetDTO fromEntity(Timesheet timesheet) {
        List<TimesheetEntryDTO> breakdownDTOs = timesheet.getEntries().stream()
            .map(TimesheetEntryDTO::fromEntity)
            .collect(Collectors.toList());

        return new TimesheetDTO(
            timesheet.getId(),
            timesheet.getWeek(),
            timesheet.getProjectId(),
            timesheet.getProjectName(),
            timesheet.getTotalHours(),
            timesheet.getHourlyRate(),
            timesheet.getStatus(),
            timesheet.getSubmittedBy(),
            breakdownDTOs
        );
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getWeek() {
        return week;
    }

    public void setWeek(String week) {
        this.week = week;
    }

    public Long getProjectId() {
        return projectId;
    }

    public void setProjectId(Long projectId) {
        this.projectId = projectId;
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public Double getTotalHours() {
        return totalHours;
    }

    public void setTotalHours(Double totalHours) {
        this.totalHours = totalHours;
    }

    public Double getHourlyRate() {
        return hourlyRate;
    }

    public void setHourlyRate(Double hourlyRate) {
        this.hourlyRate = hourlyRate;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getSubmittedBy() {
        return submittedBy;
    }

    public void setSubmittedBy(String submittedBy) {
        this.submittedBy = submittedBy;
    }

    public List<TimesheetEntryDTO> getBreakdown() {
        return breakdown;
    }

    public void setBreakdown(List<TimesheetEntryDTO> breakdown) {
        this.breakdown = breakdown;
    }
}
