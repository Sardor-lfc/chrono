package com.example.demo.config;

import com.example.demo.model.User;
import com.example.demo.repository.UserRepository;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

@Component
public class CurrentUser {

    private final UserRepository users;

    public CurrentUser(UserRepository users) {
        this.users = users;
    }

    public String email() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    public Long id() {
        return users.findByEmail(email()).map(User::getId).orElse(null);
    }
}
