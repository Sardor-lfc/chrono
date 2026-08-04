package com.example.backend.timer;

public class StartTimerRequest {

    private String category;
    private String projectName;
    private String clientName;
    private String description;
    private Boolean billable;

    // stop whatever is already running and start this instead, rather than erroring
    private Boolean replaceRunning;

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

    public Boolean getBillable() {
        return billable;
    }

    public void setBillable(Boolean billable) {
        this.billable = billable;
    }

    public Boolean getReplaceRunning() {
        return replaceRunning;
    }

    public void setReplaceRunning(Boolean replaceRunning) {
        this.replaceRunning = replaceRunning;
    }
}
