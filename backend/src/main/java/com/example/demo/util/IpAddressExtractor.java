package com.example.demo.util;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.stereotype.Component;

@Component
public class IpAddressExtractor {
    
    private static final String[] IP_HEADERS = {
        "X-Forwarded-For",
        "X-Real-IP", 
        "X-Client-IP",
        "X-Forwarded",
        "X-Cluster-Client-IP",
        "Forwarded-For",
        "Forwarded"
    };
    
    public String extractClientIp(HttpServletRequest request) {
        String ip = findIpInHeaders(request);
        if (ip != null) return ip;
        
        return processRemoteAddress(request.getRemoteAddr());
    }
    
    private String findIpInHeaders(HttpServletRequest request) {
        for (String header : IP_HEADERS) {
            String ip = request.getHeader(header);
            if (isValidIp(ip)) {
                return extractFirstIp(ip);
            }
        }
        return null;
    }
    
    private boolean isValidIp(String ip) {
        return ip != null && 
               !ip.isEmpty() && 
               !"unknown".equalsIgnoreCase(ip);
    }
    
    private String extractFirstIp(String ip) {
        if (ip.contains(",")) {
            return ip.split(",")[0].trim();
        }
        return ip;
    }
    
    private String processRemoteAddress(String remoteAddr) {
        if (isLocalhost(remoteAddr)) {
            return "127.0.0.1 (localhost)";
        }
        return remoteAddr;
    }
    
    private boolean isLocalhost(String ip) {
        return "0:0:0:0:0:0:0:1".equals(ip) || "::1".equals(ip);
    }
}