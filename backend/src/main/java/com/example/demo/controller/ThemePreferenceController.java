package com.example.demo.controller;

import com.example.demo.dto.CustomThemeDTO;
import com.example.demo.dto.ThemePreferenceDTO;
import com.example.demo.service.ThemePreferenceService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/theme-preferences")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:3001", "http://127.0.0.1:3000"}, allowCredentials = "true")
public class ThemePreferenceController {

    private static final Logger logger = LoggerFactory.getLogger(ThemePreferenceController.class);

    @Autowired
    private ThemePreferenceService themePreferenceService;

    /**
     * Get user theme preferences by email
     * GET /api/theme-preferences?email=user@example.com
     */
    @GetMapping(value = {"", "/"})
    public ResponseEntity<ThemePreferenceDTO> getUserThemePreference(@RequestParam String email) {
        logger.info("GET /api/theme-preferences - email: {}", email);
        try {
            ThemePreferenceDTO preference = themePreferenceService.getUserThemePreference(email);
            logger.info("Returning preference for {}: theme={}", email, preference.getSelectedThemeId());
            return ResponseEntity.ok(preference);
        } catch (Exception e) {
            logger.error("Error getting theme preference for email: {}", email, e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Save or update user theme preferences
     * POST /api/theme-preferences
     */
    @PostMapping(value = {"", "/"})
    public ResponseEntity<ThemePreferenceDTO> saveUserThemePreference(@RequestBody ThemePreferenceDTO dto) {
        try {
            logger.info("Saving theme preference for user: {}, theme: {}", dto.getUserEmail(), dto.getSelectedThemeId());
            ThemePreferenceDTO savedPreference = themePreferenceService.saveUserThemePreference(dto);
            return ResponseEntity.ok(savedPreference);
        } catch (Exception e) {
            logger.error("Error saving theme preference for user: {}", dto.getUserEmail(), e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Get all custom themes for a user
     * GET /api/theme-preferences/custom-themes?email=user@example.com
     */
    @GetMapping("/custom-themes")
    public ResponseEntity<List<CustomThemeDTO>> getUserCustomThemes(@RequestParam String email) {
        try {
            List<CustomThemeDTO> themes = themePreferenceService.getUserCustomThemes(email);
            return ResponseEntity.ok(themes);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Create a new custom theme
     * POST /api/theme-preferences/custom-themes?email=user@example.com
     */
    @PostMapping("/custom-themes")
    public ResponseEntity<CustomThemeDTO> createCustomTheme(@RequestParam String email,
                                                            @RequestBody CustomThemeDTO dto) {
        try {
            CustomThemeDTO createdTheme = themePreferenceService.createCustomTheme(email, dto);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdTheme);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    /**
     * Delete a custom theme
     * DELETE /api/theme-preferences/custom-themes/{themeId}?email=user@example.com
     */
    @DeleteMapping("/custom-themes/{themeId}")
    public ResponseEntity<Void> deleteCustomTheme(@RequestParam String email,
                                                  @PathVariable String themeId) {
        try {
            themePreferenceService.deleteCustomTheme(email, themeId);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
