package com.example.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "user_team_settings")
public class UserTeamSettings {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private Long userId;

    private Boolean isAdmin = false;

    // Permissions
    private Boolean permAddMembers = false;
    private Boolean permRemoveMembers = false;
    private Boolean permManageProjects = false;
    private Boolean permViewReports = false;
    private Boolean permManageSettings = false;

    // Team size will be calculated from actual team data
    // Invitations will be managed separately

    // Constructors
    public UserTeamSettings() {}

    public UserTeamSettings(Long userId) {
        this.userId = userId;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Long getUserId() {
        return userId;
    }

    public void setUserId(Long userId) {
        this.userId = userId;
    }

    public Boolean getIsAdmin() {
        return isAdmin;
    }

    public void setIsAdmin(Boolean isAdmin) {
        this.isAdmin = isAdmin;
    }

    public Boolean getPermAddMembers() {
        return permAddMembers;
    }

    public void setPermAddMembers(Boolean permAddMembers) {
        this.permAddMembers = permAddMembers;
    }

    public Boolean getPermRemoveMembers() {
        return permRemoveMembers;
    }

    public void setPermRemoveMembers(Boolean permRemoveMembers) {
        this.permRemoveMembers = permRemoveMembers;
    }

    public Boolean getPermManageProjects() {
        return permManageProjects;
    }

    public void setPermManageProjects(Boolean permManageProjects) {
        this.permManageProjects = permManageProjects;
    }

    public Boolean getPermViewReports() {
        return permViewReports;
    }

    public void setPermViewReports(Boolean permViewReports) {
        this.permViewReports = permViewReports;
    }

    public Boolean getPermManageSettings() {
        return permManageSettings;
    }

    public void setPermManageSettings(Boolean permManageSettings) {
        this.permManageSettings = permManageSettings;
    }
}
