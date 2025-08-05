package com.example.demo.service;

import com.example.demo.dto.SessionInfo;
import com.example.demo.util.DeviceDetector;
import com.example.demo.util.IpAddressExtractor;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class SessionInfoFactory {
    
    @Autowired
    private DeviceDetector deviceDetector;
    
    @Autowired
    private IpAddressExtractor ipExtractor;
    
    public SessionInfo createFromRequest(HttpServletRequest request) {
        String device = deviceDetector.detectDevice(request);
        String browser = deviceDetector.detectBrowser(request);
        String ipAddress = ipExtractor.extractClientIp(request);
        String location = "Unknown";
        
        return new SessionInfo(device, browser, ipAddress, location);
    }
    
    public SessionInfo createFromLoginData(String device, String browser, String ipAddress, String location) {
        return new SessionInfo(
            device != null ? device : "Unknown Device",
            browser != null ? browser : "Unknown Browser", 
            ipAddress != null ? ipAddress : "Unknown IP",
            location != null ? location : "Unknown"
        );
    }
}