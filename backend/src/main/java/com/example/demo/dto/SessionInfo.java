package com.example.demo.dto;

public class SessionInfo {
    private String device;
    private String browser;
    private String ipAddress;
    private String location;
    
    public SessionInfo() {}
    
    public SessionInfo(String device, String browser, String ipAddress, String location) {
        this.device = device;
        this.browser = browser;
        this.ipAddress = ipAddress;
        this.location = location;
    }
    
    public String getDevice() {
        return device;
    }
    
    public void setDevice(String device) {
        this.device = device;
    }
    
    public String getBrowser() {
        return browser;
    }
    
    public void setBrowser(String browser) {
        this.browser = browser;
    }
    
    public String getIpAddress() {
        return ipAddress;
    }
    
    public void setIpAddress(String ipAddress) {
        this.ipAddress = ipAddress;
    }
    
    public String getLocation() {
        return location;
    }
    
    public void setLocation(String location) {
        this.location = location;
    }
}