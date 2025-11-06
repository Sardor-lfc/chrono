package com.example.demo.controller;

import com.example.demo.model.*;

/**
 * Maps between entity objects and DTOs for settings.
 * Keeps conversion logic in one place.
 */
public class SettingsMapper {

    // Convert NotificationSettings entity to DTO
    public static NotificationSettingsDto toDto(UserNotificationSettings settings) {
        NotificationSettingsDto dto = new NotificationSettingsDto();
        dto.setEmailProjectUpdates(settings.getEmailProjectUpdates());
        dto.setEmailTimeReminders(settings.getEmailTimeReminders());
        dto.setEmailTeamInvitations(settings.getEmailTeamInvitations());
        dto.setEmailWeeklyReports(settings.getEmailWeeklyReports());
        dto.setEmailSecurity(settings.getEmailSecurity());
        dto.setPushTimerAlerts(settings.getPushTimerAlerts());
        dto.setPushBreakReminders(settings.getPushBreakReminders());
        dto.setPushTaskDeadlines(settings.getPushTaskDeadlines());
        dto.setPushTeamMessages(settings.getPushTeamMessages());
        dto.setInAppMentions(settings.getInAppMentions());
        dto.setInAppComments(settings.getInAppComments());
        dto.setInAppApprovals(settings.getInAppApprovals());
        dto.setInAppMilestones(settings.getInAppMilestones());
        dto.setFrequency(settings.getFrequency());
        return dto;
    }

    // Update entity from DTO (only non-null fields)
    public static void updateFromDto(UserNotificationSettings settings, NotificationSettingsDto dto) {
        if (dto.getEmailProjectUpdates() != null) settings.setEmailProjectUpdates(dto.getEmailProjectUpdates());
        if (dto.getEmailTimeReminders() != null) settings.setEmailTimeReminders(dto.getEmailTimeReminders());
        if (dto.getEmailTeamInvitations() != null) settings.setEmailTeamInvitations(dto.getEmailTeamInvitations());
        if (dto.getEmailWeeklyReports() != null) settings.setEmailWeeklyReports(dto.getEmailWeeklyReports());
        if (dto.getEmailSecurity() != null) settings.setEmailSecurity(dto.getEmailSecurity());
        if (dto.getPushTimerAlerts() != null) settings.setPushTimerAlerts(dto.getPushTimerAlerts());
        if (dto.getPushBreakReminders() != null) settings.setPushBreakReminders(dto.getPushBreakReminders());
        if (dto.getPushTaskDeadlines() != null) settings.setPushTaskDeadlines(dto.getPushTaskDeadlines());
        if (dto.getPushTeamMessages() != null) settings.setPushTeamMessages(dto.getPushTeamMessages());
        if (dto.getInAppMentions() != null) settings.setInAppMentions(dto.getInAppMentions());
        if (dto.getInAppComments() != null) settings.setInAppComments(dto.getInAppComments());
        if (dto.getInAppApprovals() != null) settings.setInAppApprovals(dto.getInAppApprovals());
        if (dto.getInAppMilestones() != null) settings.setInAppMilestones(dto.getInAppMilestones());
        if (dto.getFrequency() != null) settings.setFrequency(dto.getFrequency());
    }

    // Convert BackupSettings entity to DTO
    public static BackupSettingsDto toDto(UserBackupSettings settings) {
        BackupSettingsDto dto = new BackupSettingsDto();
        dto.setAutoBackup(settings.getAutoBackup());
        dto.setBackupFrequency(settings.getBackupFrequency());
        dto.setCloudSync(settings.getCloudSync());
        dto.setLastBackup(settings.getLastBackup() != null ? settings.getLastBackup().toString() : null);
        dto.setBackupSize(settings.getBackupSize());
        dto.setRetentionPeriod(settings.getRetentionPeriod());
        return dto;
    }

    // Update entity from DTO (only non-null fields)
    public static void updateFromDto(UserBackupSettings settings, BackupSettingsDto dto) {
        if (dto.getAutoBackup() != null) settings.setAutoBackup(dto.getAutoBackup());
        if (dto.getBackupFrequency() != null) settings.setBackupFrequency(dto.getBackupFrequency());
        if (dto.getCloudSync() != null) settings.setCloudSync(dto.getCloudSync());
        if (dto.getRetentionPeriod() != null) settings.setRetentionPeriod(dto.getRetentionPeriod());
    }

    // Convert DataPrivacySettings entity to DTO
    public static DataPrivacySettingsDto toDto(UserDataPrivacySettings settings) {
        DataPrivacySettingsDto dto = new DataPrivacySettingsDto();
        dto.setDataRetention(settings.getDataRetention());
        dto.setAutoDelete(settings.getAutoDelete());
        dto.setAnalytics(settings.getAnalytics());
        dto.setCrashReports(settings.getCrashReports());
        dto.setUsageData(settings.getUsageData());
        dto.setMarketingEmails(settings.getMarketingEmails());
        dto.setDataDownloadAvailable(settings.getDataDownloadAvailable());
        dto.setLastBackup(settings.getLastBackup() != null ? settings.getLastBackup().toString() : null);
        return dto;
    }

    // Update entity from DTO (only non-null fields)
    public static void updateFromDto(UserDataPrivacySettings settings, DataPrivacySettingsDto dto) {
        if (dto.getDataRetention() != null) settings.setDataRetention(dto.getDataRetention());
        if (dto.getAutoDelete() != null) settings.setAutoDelete(dto.getAutoDelete());
        if (dto.getAnalytics() != null) settings.setAnalytics(dto.getAnalytics());
        if (dto.getCrashReports() != null) settings.setCrashReports(dto.getCrashReports());
        if (dto.getUsageData() != null) settings.setUsageData(dto.getUsageData());
        if (dto.getMarketingEmails() != null) settings.setMarketingEmails(dto.getMarketingEmails());
    }

    // Convert TeamSettings entity to DTO
    public static TeamSettingsDto toDto(UserTeamSettings settings) {
        TeamSettingsDto dto = new TeamSettingsDto();
        dto.setIsAdmin(settings.getIsAdmin());
        dto.setPermAddMembers(settings.getPermAddMembers());
        dto.setPermRemoveMembers(settings.getPermRemoveMembers());
        dto.setPermManageProjects(settings.getPermManageProjects());
        dto.setPermViewReports(settings.getPermViewReports());
        dto.setPermManageSettings(settings.getPermManageSettings());
        return dto;
    }

    // Update entity from DTO (only non-null fields)
    public static void updateFromDto(UserTeamSettings settings, TeamSettingsDto dto) {
        if (dto.getIsAdmin() != null) settings.setIsAdmin(dto.getIsAdmin());
        if (dto.getPermAddMembers() != null) settings.setPermAddMembers(dto.getPermAddMembers());
        if (dto.getPermRemoveMembers() != null) settings.setPermRemoveMembers(dto.getPermRemoveMembers());
        if (dto.getPermManageProjects() != null) settings.setPermManageProjects(dto.getPermManageProjects());
        if (dto.getPermViewReports() != null) settings.setPermViewReports(dto.getPermViewReports());
        if (dto.getPermManageSettings() != null) settings.setPermManageSettings(dto.getPermManageSettings());
    }
}
