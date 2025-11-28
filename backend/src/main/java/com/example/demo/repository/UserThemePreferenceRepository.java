package com.example.demo.repository;

import com.example.demo.model.UserThemePreference;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserThemePreferenceRepository extends JpaRepository<UserThemePreference, Long> {

    Optional<UserThemePreference> findByUserEmail(String userEmail);

    void deleteByUserEmail(String userEmail);
}
