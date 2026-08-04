package com.example.backend.timer;

import java.time.Instant;

public class TimerDTO {

    private Long id;
    private Instant startedAt;
    private long elapsedSeconds;
    private String category;
    private String projectName;
    private String clientName;
    private String description;
    private boolean billable;
    private Double rate;

    public static TimerDTO from(RunningTimer timer, Double rate) {
        TimerDTO dto = new TimerDTO();
        dto.id = timer.getId();
        dto.startedAt = timer.getStartedAt();
        dto.elapsedSeconds = timer.elapsedSeconds();
        dto.category = timer.getCategory();
        dto.projectName = timer.getProjectName();
        dto.clientName = timer.getClientName();
        dto.description = timer.getDescription();
        dto.billable = timer.isBillable();
        dto.rate = rate;
        return dto;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Instant getStartedAt() {
        return startedAt;
    }

    public void setStartedAt(Instant startedAt) {
        this.startedAt = startedAt;
    }

    public long getElapsedSeconds() {
        return elapsedSeconds;
    }

    public void setElapsedSeconds(long elapsedSeconds) {
        this.elapsedSeconds = elapsedSeconds;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public String getClientName() {
        return clientName;
    }

    public void setClientName(String clientName) {
        this.clientName = clientName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public boolean isBillable() {
        return billable;
    }

    public void setBillable(boolean billable) {
        this.billable = billable;
    }

    public Double getRate() {
        return rate;
    }

    public void setRate(Double rate) {
        this.rate = rate;
    }
}
