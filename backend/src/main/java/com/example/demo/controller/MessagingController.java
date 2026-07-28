package com.example.demo.controller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import com.example.demo.model.Conversation;
import com.example.demo.model.Message;
import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import com.example.demo.service.MessagingService;
import com.example.backend.TeamMember;
import com.example.backend.TeamMemberRepository;

import java.util.*;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/messages")
public class MessagingController {

    private static final Logger logger = LoggerFactory.getLogger(MessagingController.class);

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MessagingService messagingService;

    @Autowired
    private TeamMemberRepository teamMemberRepository;

    private Long getCurrentUserId() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        return userRepository.findByEmail(email).map(User::getId).orElse(null);
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping("/conversations")
    public ResponseEntity<?> getConversations() {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }

            List<Conversation> conversations = messagingService.getUserConversations(userId);
            List<Map<String, Object>> result = conversations.stream()
                .map(c -> messagingService.conversationToMap(c, userId))
                .collect(Collectors.toList());

            return ResponseEntity.ok(result);
        } catch (Exception e) {
            logger.error("Error fetching conversations", e);
            return ResponseEntity.badRequest().body("Error fetching conversations");
        }
    }

    @PostMapping("/conversations")
    public ResponseEntity<?> createConversation(@RequestBody Map<String, Object> body) {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }

            Object participantIdObj = body.get("participantId");
            if (participantIdObj == null) {
                return ResponseEntity.badRequest().body("participantId is required");
            }

            Long participantId = Long.valueOf(participantIdObj.toString());

            // must be one of the caller's own team members
            if (!teamMemberRepository.existsByIdAndOwnerEmail(participantId, getCurrentUserEmail())) {
                return ResponseEntity.badRequest().body("Team member not found with id: " + participantId);
            }

            Conversation conv = messagingService.createConversation(userId, participantId);

            if (conv == null) {
                return ResponseEntity.badRequest().body("Could not create conversation");
            }

            return ResponseEntity.ok(messagingService.conversationToMap(conv, userId));
        } catch (Exception e) {
            logger.error("Error creating conversation", e);
            return ResponseEntity.badRequest().body("Error creating conversation");
        }
    }

    @GetMapping("/conversations/{id}")
    public ResponseEntity<?> getConversation(@PathVariable Long id) {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }

            Conversation conv = messagingService.getConversation(id, userId);
            if (conv == null) {
                return ResponseEntity.notFound().build();
            }

            return ResponseEntity.ok(messagingService.conversationToMap(conv, userId));
        } catch (Exception e) {
            logger.error("Error fetching conversation", e);
            return ResponseEntity.badRequest().body("Error fetching conversation");
        }
    }

    @DeleteMapping("/conversations/{id}")
    public ResponseEntity<?> deleteConversation(@PathVariable Long id) {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }

            messagingService.deleteConversation(id, userId);
            return ResponseEntity.ok(Map.of("message", "Conversation deleted"));
        } catch (Exception e) {
            logger.error("Error deleting conversation", e);
            return ResponseEntity.badRequest().body("Error deleting conversation");
        }
    }

    @PostMapping("/conversations/{id}/messages")
    public ResponseEntity<?> sendMessage(@PathVariable Long id, @RequestBody Map<String, String> body) {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }

            String content = body.get("content");
            if (content == null || content.trim().isEmpty()) {
                return ResponseEntity.badRequest().body("Message content is required");
            }

            Message msg = messagingService.sendMessage(id, userId, content);
            if (msg == null) {
                return ResponseEntity.badRequest().body("Could not send message");
            }

            return ResponseEntity.ok(messagingService.messageToMap(msg));
        } catch (Exception e) {
            logger.error("Error sending message", e);
            return ResponseEntity.badRequest().body("Error sending message");
        }
    }

    @PostMapping("/conversations/{id}/read")
    public ResponseEntity<?> markAsRead(@PathVariable Long id) {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }

            messagingService.markConversationAsRead(id, userId);
            return ResponseEntity.ok(Map.of("message", "Marked as read"));
        } catch (Exception e) {
            logger.error("Error marking as read", e);
            return ResponseEntity.badRequest().body("Error marking as read");
        }
    }

    @GetMapping("/unread-count")
    public ResponseEntity<?> getUnreadCount() {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }

            int count = messagingService.getTotalUnreadCount(userId);
            return ResponseEntity.ok(Map.of("unreadCount", count));
        } catch (Exception e) {
            logger.error("Error fetching unread count", e);
            return ResponseEntity.badRequest().body("Error fetching unread count");
        }
    }

    @GetMapping("/available-users")
    public ResponseEntity<?> getAvailableUsers() {
        try {
            Long userId = getCurrentUserId();
            if (userId == null) {
                return ResponseEntity.status(401).body("User not authenticated");
            }

            // scope to the caller, findAll would return everyone's team members
            List<TeamMember> members = teamMemberRepository.findByOwnerEmail(getCurrentUserEmail());
            List<Map<String, Object>> result = members.stream()
                .map(m -> {
                    Map<String, Object> map = new HashMap<>();
                    map.put("id", m.getId().toString());
                    map.put("name", m.getFirstName());
                    map.put("email", m.getEmail());
                    map.put("avatar", m.getAvatar());
                    map.put("role", m.getTeamOfWork() != null ? m.getTeamOfWork() : "Member");
                    map.put("isOnline", "active".equals(m.getStatus()) || "online".equals(m.getStatus()));
                    return map;
                })
                .collect(Collectors.toList());

            return ResponseEntity.ok(result);
        } catch (Exception e) {
            logger.error("Error fetching users", e);
            return ResponseEntity.badRequest().body("Error fetching users");
        }
    }
}
