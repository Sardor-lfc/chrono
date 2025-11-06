package com.example.demo.model;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "user_backup_settings")
public class UserBackupSettings {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private Long userId;

    private Boolean autoBackup = true;

    @Column(nullable = false)
    private String backupFrequency = "weekly"; // daily, weekly, monthly

    private Boolean cloudSync = true;

    private OffsetDateTime lastBackup;

    private String backupSize = "0 MB";

    private Integer retentionPeriod = 90; // days

    // Constructors
    public UserBackupSettings() {}

    public UserBackupSettings(Long userId) {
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

    public Boolean getAutoBackup() {
        return autoBackup;
    }

    public void setAutoBackup(Boolean autoBackup) {
        this.autoBackup = autoBackup;
    }

    public String getBackupFrequency() {
        return backupFrequency;
    }

    public void setBackupFrequency(String backupFrequency) {
        this.backupFrequency = backupFrequency;
    }

    public Boolean getCloudSync() {
        return cloudSync;
    }

    public void setCloudSync(Boolean cloudSync) {
        this.cloudSync = cloudSync;
    }

    public OffsetDateTime getLastBackup() {
        return lastBackup;
    }

    public void setLastBackup(OffsetDateTime lastBackup) {
        this.lastBackup = lastBackup;
    }

    public String getBackupSize() {
        return backupSize;
    }

    public void setBackupSize(String backupSize) {
        this.backupSize = backupSize;
    }

    public Integer getRetentionPeriod() {
        return retentionPeriod;
    }

    public void setRetentionPeriod(Integer retentionPeriod) {
        this.retentionPeriod = retentionPeriod;
    }
}
