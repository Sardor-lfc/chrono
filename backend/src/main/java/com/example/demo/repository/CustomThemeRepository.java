package com.example.demo.repository;

import com.example.demo.model.CustomTheme;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface CustomThemeRepository extends JpaRepository<CustomTheme, Long> {

    List<CustomTheme> findByUserEmail(String userEmail);

    Optional<CustomTheme> findByUserEmailAndThemeId(String userEmail, String themeId);

    void deleteByUserEmailAndThemeId(String userEmail, String themeId);

    void deleteByUserEmail(String userEmail);
}
