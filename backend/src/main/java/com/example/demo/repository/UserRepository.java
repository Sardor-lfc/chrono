package com.example.demo.repository;

import com.example.demo.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {
    
    // Check if user exists by email
    boolean existsByEmail(String email);
    
    // Find user by email for login
    Optional<User> findByEmail(String email);
}
