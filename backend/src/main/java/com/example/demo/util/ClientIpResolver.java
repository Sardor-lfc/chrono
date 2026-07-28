package com.example.demo.util;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

/**
 * Client IP for rate limiting. X-Forwarded-For is just a header anyone can set, so
 * we only read it when we know a proxy in front of us overwrites it. Otherwise you
 * could change the header on every request and never hit the login limit.
 */
@Component
public class ClientIpResolver {

    private final boolean behindProxy;

    public ClientIpResolver(@Value("${security.trust-proxy-headers:false}") boolean behindProxy) {
        this.behindProxy = behindProxy;
    }

    public String resolve(HttpServletRequest request) {
        if (behindProxy) {
            String forwarded = request.getHeader("X-Forwarded-For");
            if (forwarded != null && !forwarded.isBlank()) {
                // left-most entry is the original client
                return forwarded.split(",")[0].trim();
            }

            String realIp = request.getHeader("X-Real-IP");
            if (realIp != null && !realIp.isBlank()) {
                return realIp.trim();
            }
        }
        return request.getRemoteAddr();
    }
}
