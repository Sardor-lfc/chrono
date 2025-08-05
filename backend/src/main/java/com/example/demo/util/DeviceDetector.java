package com.example.demo.util;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Component;

@Component
public class DeviceDetector {
    
    public String detectDevice(HttpServletRequest request) {
        String userAgent = getUserAgent(request);
        if (userAgent == null) return "Unknown Device";
        
        if (isMobileDevice(userAgent)) {
            return getMobileDeviceType(userAgent);
        }
        
        return getDesktopDeviceType(userAgent);
    }
    
    public String detectBrowser(HttpServletRequest request) {
        String userAgent = getUserAgent(request);
        if (userAgent == null) return "Unknown Browser";
        
        if (userAgent.contains("Edg/") || userAgent.contains("Edge/")) return "Edge";
        if (userAgent.contains("Chrome") && !userAgent.contains("Edg")) return "Chrome";
        if (userAgent.contains("Firefox")) return "Firefox";
        if (userAgent.contains("Safari") && !userAgent.contains("Chrome")) return "Safari";
        if (userAgent.contains("Opera") || userAgent.contains("OPR")) return "Opera";
        
        return "Unknown Browser";
    }
    
    private String getUserAgent(HttpServletRequest request) {
        return request.getHeader("User-Agent");
    }
    
    private boolean isMobileDevice(String userAgent) {
        return userAgent.contains("Mobile") || 
               userAgent.contains("Android") || 
               userAgent.contains("iPhone") ||
               userAgent.contains("iPad");
    }
    
    private String getMobileDeviceType(String userAgent) {
        if (userAgent.contains("iPhone")) return "iPhone";
        if (userAgent.contains("iPad")) return "iPad";
        if (userAgent.contains("Android")) return "Android Device";
        return "Mobile Device";
    }
    
    private String getDesktopDeviceType(String userAgent) {
        if (userAgent.contains("Macintosh") || userAgent.contains("Mac OS X")) {
            return "Mac";
        }
        
        if (userAgent.contains("Windows NT")) {
            if (userAgent.contains("Windows NT 10.0")) return "Windows 10/11";
            if (userAgent.contains("Windows NT 6.3")) return "Windows 8.1";
            if (userAgent.contains("Windows NT 6.1")) return "Windows 7";
            return "Windows PC";
        }
        
        if (userAgent.contains("Linux")) return "Linux PC";
        
        return "Desktop";
    }
}