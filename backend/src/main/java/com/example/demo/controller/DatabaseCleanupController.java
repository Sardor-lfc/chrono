package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class DatabaseCleanupController {
    
    @Autowired
    private UserRepository userRepository;
    
    @GetMapping("/duplicate-users")
    public ResponseEntity<?> findDuplicateUsers() {
        List<User> allUsers = userRepository.findAll();
        
        // Group users by email and find duplicates
        Map<String, List<User>> usersByEmail = allUsers.stream()
                .collect(Collectors.groupingBy(User::getEmail));
        
        Map<String, List<User>> duplicates = usersByEmail.entrySet().stream()
                .filter(entry -> entry.getValue().size() > 1)
                .collect(Collectors.toMap(
                    Map.Entry::getKey,
                    Map.Entry::getValue
                ));
        
        if (duplicates.isEmpty()) {
            return ResponseEntity.ok(Map.of(
                "message", "No duplicate users found",
                "duplicates", duplicates
            ));
        }
        
        return ResponseEntity.ok(Map.of(
            "message", "Found " + duplicates.size() + " email(s) with duplicates",
            "duplicates", duplicates.entrySet().stream()
                .collect(Collectors.toMap(
                    Map.Entry::getKey,
                    entry -> entry.getValue().stream()
                        .map(user -> Map.of(
                            "id", user.getId(),
                            "name", user.getName(),
                            "email", user.getEmail()
                        ))
                        .collect(Collectors.toList())
                ))
        ));
    }
    
    @DeleteMapping("/remove-duplicate/{userId}")
    public ResponseEntity<?> removeDuplicateUser(@PathVariable Long userId) {
        try {
            User user = userRepository.findById(userId).orElse(null);
            if (user == null) {
                return ResponseEntity.badRequest().body("User not found");
            }
            
            String email = user.getEmail();
            userRepository.deleteById(userId);
            
            return ResponseEntity.ok(Map.of(
                "message", "Successfully removed duplicate user",
                "removedUser", Map.of(
                    "id", userId,
                    "email", email
                )
            ));
        } catch (Exception e) {
            return ResponseEntity.internalServerError().body("Failed to remove user: " + e.getMessage());
        }
    }
    
    @GetMapping("/all-users")
    public ResponseEntity<?> getAllUsers() {
        List<User> users = userRepository.findAll();
        return ResponseEntity.ok(users.stream()
            .map(user -> Map.of(
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "twoFactorEnabled", user.isTwoFactorEnabled()
            ))
            .collect(Collectors.toList()));
    }
}
