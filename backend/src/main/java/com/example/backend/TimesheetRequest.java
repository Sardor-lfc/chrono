package com.example.backend;

import java.util.List;

public class TimesheetRequest {
    private String week;
    private Long projectId;
    private String projectName;
    private Double totalHours;
    private Double hourlyRate;
    private String submittedBy;
    private List<TimesheetEntryDTO> breakdown;

    // Constructors
    public TimesheetRequest() {
    }

    public TimesheetRequest(String week, Long projectId, String projectName, Double totalHours,
                           Double hourlyRate, String submittedBy, List<TimesheetEntryDTO> breakdown) {
        this.week = week;
        this.projectId = projectId;
        this.projectName = projectName;
        this.totalHours = totalHours;
        this.hourlyRate = hourlyRate;
        this.submittedBy = submittedBy;
        this.breakdown = breakdown;
    }

    // Getters and Setters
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
