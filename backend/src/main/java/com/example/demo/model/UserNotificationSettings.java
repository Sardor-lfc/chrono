package com.example.demo.model;

import jakarta.persistence.*;

@Entity
@Table(name = "user_notification_settings")
public class UserNotificationSettings {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private Long userId;

    // Email notifications
    private Boolean emailProjectUpdates = true;
    private Boolean emailTimeReminders = true;
    private Boolean emailTeamInvitations = true;
    private Boolean emailWeeklyReports = false;
    private Boolean emailSecurity = true;

    // Push notifications
    private Boolean pushTimerAlerts = true;
    private Boolean pushBreakReminders = true;
    private Boolean pushTaskDeadlines = true;
    private Boolean pushTeamMessages = false;

    // In-app notifications
    private Boolean inAppMentions = true;
    private Boolean inAppComments = true;
    private Boolean inAppApprovals = true;
    private Boolean inAppMilestones = true;

    // Notification frequency
    @Column(nullable = false)
    private String frequency = "immediate"; // immediate, daily, weekly, never

    // Constructors
    public UserNotificationSettings() {}

    public UserNotificationSettings(Long userId) {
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

    public Boolean getEmailProjectUpdates() {
        return emailProjectUpdates;
    }

    public void setEmailProjectUpdates(Boolean emailProjectUpdates) {
        this.emailProjectUpdates = emailProjectUpdates;
    }

    public Boolean getEmailTimeReminders() {
        return emailTimeReminders;
    }

    public void setEmailTimeReminders(Boolean emailTimeReminders) {
        this.emailTimeReminders = emailTimeReminders;
    }

    public Boolean getEmailTeamInvitations() {
        return emailTeamInvitations;
    }

    public void setEmailTeamInvitations(Boolean emailTeamInvitations) {
        this.emailTeamInvitations = emailTeamInvitations;
    }

    public Boolean getEmailWeeklyReports() {
        return emailWeeklyReports;
    }

    public void setEmailWeeklyReports(Boolean emailWeeklyReports) {
        this.emailWeeklyReports = emailWeeklyReports;
    }

    public Boolean getEmailSecurity() {
        return emailSecurity;
    }

    public void setEmailSecurity(Boolean emailSecurity) {
        this.emailSecurity = emailSecurity;
    }

    public Boolean getPushTimerAlerts() {
        return pushTimerAlerts;
    }

    public void setPushTimerAlerts(Boolean pushTimerAlerts) {
        this.pushTimerAlerts = pushTimerAlerts;
    }

    public Boolean getPushBreakReminders() {
        return pushBreakReminders;
    }

    public void setPushBreakReminders(Boolean pushBreakReminders) {
        this.pushBreakReminders = pushBreakReminders;
    }

    public Boolean getPushTaskDeadlines() {
        return pushTaskDeadlines;
    }

    public void setPushTaskDeadlines(Boolean pushTaskDeadlines) {
        this.pushTaskDeadlines = pushTaskDeadlines;
    }

    public Boolean getPushTeamMessages() {
        return pushTeamMessages;
    }

    public void setPushTeamMessages(Boolean pushTeamMessages) {
        this.pushTeamMessages = pushTeamMessages;
    }

    public Boolean getInAppMentions() {
        return inAppMentions;
    }

    public void setInAppMentions(Boolean inAppMentions) {
        this.inAppMentions = inAppMentions;
    }

    public Boolean getInAppComments() {
        return inAppComments;
    }

    public void setInAppComments(Boolean inAppComments) {
        this.inAppComments = inAppComments;
    }

    public Boolean getInAppApprovals() {
        return inAppApprovals;
    }

    public void setInAppApprovals(Boolean inAppApprovals) {
        this.inAppApprovals = inAppApprovals;
    }

    public Boolean getInAppMilestones() {
        return inAppMilestones;
    }

    public void setInAppMilestones(Boolean inAppMilestones) {
        this.inAppMilestones = inAppMilestones;
    }

    public String getFrequency() {
        return frequency;
    }

    public void setFrequency(String frequency) {
        this.frequency = frequency;
    }
}
