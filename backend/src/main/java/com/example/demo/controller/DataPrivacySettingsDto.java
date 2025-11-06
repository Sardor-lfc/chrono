package com.example.demo.controller;

public class DataPrivacySettingsDto {
    private Integer dataRetention;
    private Boolean autoDelete;
    private Boolean analytics;
    private Boolean crashReports;
    private Boolean usageData;
    private Boolean marketingEmails;
    private Boolean dataDownloadAvailable;
    private String lastBackup;

    // Getters and Setters
    public Integer getDataRetention() { return dataRetention; }
    public void setDataRetention(Integer dataRetention) { this.dataRetention = dataRetention; }

    public Boolean getAutoDelete() { return autoDelete; }
    public void setAutoDelete(Boolean autoDelete) { this.autoDelete = autoDelete; }

    public Boolean getAnalytics() { return analytics; }
    public void setAnalytics(Boolean analytics) { this.analytics = analytics; }

    public Boolean getCrashReports() { return crashReports; }
    public void setCrashReports(Boolean crashReports) { this.crashReports = crashReports; }

    public Boolean getUsageData() { return usageData; }
    public void setUsageData(Boolean usageData) { this.usageData = usageData; }

    public Boolean getMarketingEmails() { return marketingEmails; }
    public void setMarketingEmails(Boolean marketingEmails) { this.marketingEmails = marketingEmails; }

    public Boolean getDataDownloadAvailable() { return dataDownloadAvailable; }
    public void setDataDownloadAvailable(Boolean dataDownloadAvailable) { this.dataDownloadAvailable = dataDownloadAvailable; }

    public String getLastBackup() { return lastBackup; }
    public void setLastBackup(String lastBackup) { this.lastBackup = lastBackup; }
}
