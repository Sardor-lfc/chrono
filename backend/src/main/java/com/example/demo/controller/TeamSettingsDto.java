package com.example.demo.controller;

public class TeamSettingsDto {
    private Boolean isAdmin;
    private Boolean permAddMembers;
    private Boolean permRemoveMembers;
    private Boolean permManageProjects;
    private Boolean permViewReports;
    private Boolean permManageSettings;

    // Getters and Setters
    public Boolean getIsAdmin() { return isAdmin; }
    public void setIsAdmin(Boolean isAdmin) { this.isAdmin = isAdmin; }

    public Boolean getPermAddMembers() { return permAddMembers; }
    public void setPermAddMembers(Boolean permAddMembers) { this.permAddMembers = permAddMembers; }

    public Boolean getPermRemoveMembers() { return permRemoveMembers; }
    public void setPermRemoveMembers(Boolean permRemoveMembers) { this.permRemoveMembers = permRemoveMembers; }

    public Boolean getPermManageProjects() { return permManageProjects; }
    public void setPermManageProjects(Boolean permManageProjects) { this.permManageProjects = permManageProjects; }

    public Boolean getPermViewReports() { return permViewReports; }
    public void setPermViewReports(Boolean permViewReports) { this.permViewReports = permViewReports; }

    public Boolean getPermManageSettings() { return permManageSettings; }
    public void setPermManageSettings(Boolean permManageSettings) { this.permManageSettings = permManageSettings; }
}
