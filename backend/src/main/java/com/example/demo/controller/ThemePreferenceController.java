package com.example.demo.controller;

import com.example.demo.dto.CustomThemeDTO;
import com.example.demo.dto.ThemePreferenceDTO;
import com.example.demo.service.ThemePreferenceService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/theme-preferences")
public class ThemePreferenceController {

    private static final Logger logger = LoggerFactory.getLogger(ThemePreferenceController.class);

    @Autowired
    private ThemePreferenceService themePreferenceService;

    // always the signed in user, never an email from the request
    private String currentUser() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    /**
     * Get theme preferences for the signed in user.
     * GET /api/theme-preferences
     */
    @GetMapping(value = {"", "/"})
    public ResponseEntity<ThemePreferenceDTO> getUserThemePreference() {
        try {
            return ResponseEntity.ok(themePreferenceService.getUserThemePreference(currentUser()));
        } catch (Exception e) {
            logger.error("Error getting theme preference", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Save or update theme preferences for the signed in user.
     * POST /api/theme-preferences
     */
    @PostMapping(value = {"", "/"})
    public ResponseEntity<ThemePreferenceDTO> saveUserThemePreference(@RequestBody ThemePreferenceDTO dto) {
        try {
            dto.setUserEmail(currentUser());
            return ResponseEntity.ok(themePreferenceService.saveUserThemePreference(dto));
        } catch (Exception e) {
            logger.error("Error saving theme preference", e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Get all custom themes for the signed in user.
     * GET /api/theme-preferences/custom-themes
     */
    @GetMapping("/custom-themes")
    public ResponseEntity<List<CustomThemeDTO>> getUserCustomThemes() {
        try {
            return ResponseEntity.ok(themePreferenceService.getUserCustomThemes(currentUser()));
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Create a new custom theme for the signed in user.
     * POST /api/theme-preferences/custom-themes
     */
    @PostMapping("/custom-themes")
    public ResponseEntity<CustomThemeDTO> createCustomTheme(@RequestBody CustomThemeDTO dto) {
        try {
            CustomThemeDTO createdTheme = themePreferenceService.createCustomTheme(currentUser(), dto);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdTheme);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Delete one of the signed in user's custom themes.
     * DELETE /api/theme-preferences/custom-themes/{themeId}
     */
    @DeleteMapping("/custom-themes/{themeId}")
    public ResponseEntity<Void> deleteCustomTheme(@PathVariable String themeId) {
        try {
            themePreferenceService.deleteCustomTheme(currentUser(), themeId);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
