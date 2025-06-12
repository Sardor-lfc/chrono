package com.example.backend;

public class ProjectEntry {
    private Long id;
    private String startTime;
    private String endTime;
    private String project;
    private String description;

    public ProjectEntry() {
    }

    public ProjectEntry(String startTime, String endTime, String project, String description) {
        this.startTime = startTime;
        this.endTime = endTime;
        this.project = project;
        this.description = description;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getStartTime() {
        return startTime;
    }

    public void setStartTime(String startTime) {
        this.startTime = startTime;
    }

    public String getEndTime() {
        return endTime;
    }

    public void setEndTime(String endTime) {
        this.endTime = endTime;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}
