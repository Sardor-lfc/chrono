package com.example.demo.controller;

public class BackupSettingsDto {
    private Boolean autoBackup;
    private String backupFrequency;
    private Boolean cloudSync;
    private String lastBackup;
    private String backupSize;
    private Integer retentionPeriod;

    // Getters and Setters
    public Boolean getAutoBackup() { return autoBackup; }
    public void setAutoBackup(Boolean autoBackup) { this.autoBackup = autoBackup; }

    public String getBackupFrequency() { return backupFrequency; }
    public void setBackupFrequency(String backupFrequency) { this.backupFrequency = backupFrequency; }

    public Boolean getCloudSync() { return cloudSync; }
    public void setCloudSync(Boolean cloudSync) { this.cloudSync = cloudSync; }

    public String getLastBackup() { return lastBackup; }
    public void setLastBackup(String lastBackup) { this.lastBackup = lastBackup; }

    public String getBackupSize() { return backupSize; }
    public void setBackupSize(String backupSize) { this.backupSize = backupSize; }

    public Integer getRetentionPeriod() { return retentionPeriod; }
    public void setRetentionPeriod(Integer retentionPeriod) { this.retentionPeriod = retentionPeriod; }
}
