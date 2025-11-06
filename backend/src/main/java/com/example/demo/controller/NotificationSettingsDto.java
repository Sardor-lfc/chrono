package com.example.demo.controller;

public class NotificationSettingsDto {
    private Boolean emailProjectUpdates;
    private Boolean emailTimeReminders;
    private Boolean emailTeamInvitations;
    private Boolean emailWeeklyReports;
    private Boolean emailSecurity;
    private Boolean pushTimerAlerts;
    private Boolean pushBreakReminders;
    private Boolean pushTaskDeadlines;
    private Boolean pushTeamMessages;
    private Boolean inAppMentions;
    private Boolean inAppComments;
    private Boolean inAppApprovals;
    private Boolean inAppMilestones;
    private String frequency;

    // Getters and Setters
    public Boolean getEmailProjectUpdates() { return emailProjectUpdates; }
    public void setEmailProjectUpdates(Boolean emailProjectUpdates) { this.emailProjectUpdates = emailProjectUpdates; }

    public Boolean getEmailTimeReminders() { return emailTimeReminders; }
    public void setEmailTimeReminders(Boolean emailTimeReminders) { this.emailTimeReminders = emailTimeReminders; }

    public Boolean getEmailTeamInvitations() { return emailTeamInvitations; }
    public void setEmailTeamInvitations(Boolean emailTeamInvitations) { this.emailTeamInvitations = emailTeamInvitations; }

    public Boolean getEmailWeeklyReports() { return emailWeeklyReports; }
    public void setEmailWeeklyReports(Boolean emailWeeklyReports) { this.emailWeeklyReports = emailWeeklyReports; }

    public Boolean getEmailSecurity() { return emailSecurity; }
    public void setEmailSecurity(Boolean emailSecurity) { this.emailSecurity = emailSecurity; }

    public Boolean getPushTimerAlerts() { return pushTimerAlerts; }
    public void setPushTimerAlerts(Boolean pushTimerAlerts) { this.pushTimerAlerts = pushTimerAlerts; }

    public Boolean getPushBreakReminders() { return pushBreakReminders; }
    public void setPushBreakReminders(Boolean pushBreakReminders) { this.pushBreakReminders = pushBreakReminders; }

    public Boolean getPushTaskDeadlines() { return pushTaskDeadlines; }
    public void setPushTaskDeadlines(Boolean pushTaskDeadlines) { this.pushTaskDeadlines = pushTaskDeadlines; }

    public Boolean getPushTeamMessages() { return pushTeamMessages; }
    public void setPushTeamMessages(Boolean pushTeamMessages) { this.pushTeamMessages = pushTeamMessages; }

    public Boolean getInAppMentions() { return inAppMentions; }
    public void setInAppMentions(Boolean inAppMentions) { this.inAppMentions = inAppMentions; }

    public Boolean getInAppComments() { return inAppComments; }
    public void setInAppComments(Boolean inAppComments) { this.inAppComments = inAppComments; }

    public Boolean getInAppApprovals() { return inAppApprovals; }
    public void setInAppApprovals(Boolean inAppApprovals) { this.inAppApprovals = inAppApprovals; }

    public Boolean getInAppMilestones() { return inAppMilestones; }
    public void setInAppMilestones(Boolean inAppMilestones) { this.inAppMilestones = inAppMilestones; }

    public String getFrequency() { return frequency; }
    public void setFrequency(String frequency) { this.frequency = frequency; }
}
