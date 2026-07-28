package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.model.UserSession;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.SessionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/user-sessions")
public class UserSessionController {
    
    @Autowired
    private SessionService sessionService;
    
    @Autowired
    private UserRepository userRepository;
    
    @GetMapping("/active")
    public ResponseEntity<?> getActiveSessions(@AuthenticationPrincipal UserDetails userDetails) {
        try {
            User user = userRepository.findByEmail(userDetails.getUsername())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            List<UserSession> sessions = sessionService.getActiveSessions(user.getId());
            
            List<Map<String, Object>> sessionData = sessions.stream()
                    .map(this::convertToSessionData)
                    .collect(Collectors.toList());
            
            return ResponseEntity.ok(Map.of("sessions", sessionData));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to fetch active sessions"));
        }
    }
    
    @PostMapping("/revoke/{sessionId}")
    public ResponseEntity<?> revokeSession(@PathVariable String sessionId,
                                          @AuthenticationPrincipal UserDetails userDetails) {
        try {
            User user = userRepository.findByEmail(userDetails.getUsername())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            boolean revoked = sessionService.revokeSession(sessionId, user.getId());

            if (revoked) {
                return ResponseEntity.ok(Map.of("message", "Session revoked successfully"));
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Session not found"));
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to revoke session"));
        }
    }
    
    @PostMapping("/revoke-all-others")
    public ResponseEntity<?> revokeAllOtherSessions(@RequestBody Map<String, String> request,
                                                   @AuthenticationPrincipal UserDetails userDetails) {
        try {
            User user = userRepository.findByEmail(userDetails.getUsername())
                    .orElseThrow(() -> new RuntimeException("User not found"));
            
            String currentSessionId = request.get("currentSessionId");
            if (currentSessionId == null) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Current session ID is required"));
            }
            
            sessionService.revokeAllOtherSessions(user.getId(), currentSessionId);
            
            return ResponseEntity.ok(Map.of("message", "All other sessions revoked successfully"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to revoke other sessions"));
        }
    }
    
    @PostMapping("/update-activity")
    public ResponseEntity<?> updateActivity(@RequestBody Map<String, String> request,
                                           @AuthenticationPrincipal UserDetails userDetails) {
        try {
            User user = userRepository.findByEmail(userDetails.getUsername())
                    .orElseThrow(() -> new RuntimeException("User not found"));

            String sessionId = request.get("sessionId");
            if (sessionId == null) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "Session ID is required"));
            }

            if (!sessionService.updateLastActive(sessionId, user.getId())) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(Map.of("error", "Session not found"));
            }

            return ResponseEntity.ok(Map.of("message", "Activity updated"));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to update activity"));
        }
    }
    
    private Map<String, Object> convertToSessionData(UserSession session) {
        Map<String, Object> sessionMap = new HashMap<>();
        sessionMap.put("id", session.getSessionId());
        sessionMap.put("device", session.getDevice());
        sessionMap.put("browser", session.getBrowser());
        sessionMap.put("ipAddress", session.getIpAddress());
        sessionMap.put("location", getLocationOrDefault(session.getLocation()));
        sessionMap.put("lastActive", session.getLastActiveAt().toString());
        sessionMap.put("createdAt", session.getCreatedAt().toString());
        sessionMap.put("isCurrent", false);
        return sessionMap;
    }
    
    private String getLocationOrDefault(String location) {
        return location != null ? location : "Unknown";
    }
}