package com.example.demo.model;

import jakarta.persistence.*;
import java.time.OffsetDateTime;

@Entity
@Table(name = "user_data_privacy_settings")
public class UserDataPrivacySettings {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private Long userId;

    private Integer dataRetention = 365; // days

    private Boolean autoDelete = false;

    private Boolean analytics = true;

    private Boolean crashReports = true;

    private Boolean usageData = true;

    private Boolean marketingEmails = false;

    private Boolean dataDownloadAvailable = true;

    private OffsetDateTime lastBackup;

    // Constructors
    public UserDataPrivacySettings() {}

    public UserDataPrivacySettings(Long userId) {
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

    public Integer getDataRetention() {
        return dataRetention;
    }

    public void setDataRetention(Integer dataRetention) {
        this.dataRetention = dataRetention;
    }

    public Boolean getAutoDelete() {
        return autoDelete;
    }

    public void setAutoDelete(Boolean autoDelete) {
        this.autoDelete = autoDelete;
    }

    public Boolean getAnalytics() {
        return analytics;
    }

    public void setAnalytics(Boolean analytics) {
        this.analytics = analytics;
    }

    public Boolean getCrashReports() {
        return crashReports;
    }

    public void setCrashReports(Boolean crashReports) {
        this.crashReports = crashReports;
    }

    public Boolean getUsageData() {
        return usageData;
    }

    public void setUsageData(Boolean usageData) {
        this.usageData = usageData;
    }

    public Boolean getMarketingEmails() {
        return marketingEmails;
    }

    public void setMarketingEmails(Boolean marketingEmails) {
        this.marketingEmails = marketingEmails;
    }

    public Boolean getDataDownloadAvailable() {
        return dataDownloadAvailable;
    }

    public void setDataDownloadAvailable(Boolean dataDownloadAvailable) {
        this.dataDownloadAvailable = dataDownloadAvailable;
    }

    public OffsetDateTime getLastBackup() {
        return lastBackup;
    }

    public void setLastBackup(OffsetDateTime lastBackup) {
        this.lastBackup = lastBackup;
    }
}
