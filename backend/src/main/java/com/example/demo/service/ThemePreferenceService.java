package com.example.demo.service;

import com.example.demo.dto.CustomThemeDTO;
import com.example.demo.dto.ThemePreferenceDTO;
import com.example.demo.model.CustomTheme;
import com.example.demo.model.UserThemePreference;
import com.example.demo.repository.CustomThemeRepository;
import com.example.demo.repository.UserThemePreferenceRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ThemePreferenceService {

    private static final Logger logger = LoggerFactory.getLogger(ThemePreferenceService.class);

    @Autowired
    private UserThemePreferenceRepository themePreferenceRepository;

    @Autowired
    private CustomThemeRepository customThemeRepository;

    public ThemePreferenceDTO getUserThemePreference(String userEmail) {
        logger.info("Getting theme preference for user: {}", userEmail);
        UserThemePreference preference = themePreferenceRepository.findByUserEmail(userEmail)
                .orElseGet(() -> createDefaultPreference(userEmail));

        logger.info("Found theme preference: {}", preference.getSelectedThemeId());
        return convertToDTO(preference);
    }

    @Transactional
    public ThemePreferenceDTO saveUserThemePreference(ThemePreferenceDTO dto) {
        logger.info("Saving theme preference - email: {}, theme: {}", dto.getUserEmail(), dto.getSelectedThemeId());

        UserThemePreference preference = themePreferenceRepository.findByUserEmail(dto.getUserEmail())
                .orElse(new UserThemePreference(dto.getUserEmail()));

        // handle null values with defaults
        preference.setSelectedThemeId(dto.getSelectedThemeId() != null ? dto.getSelectedThemeId() : "default-light");
        preference.setFontSize(dto.getFontSize() != null ? dto.getFontSize() : 16);
        preference.setAnimationsEnabled(dto.getAnimationsEnabled() != null ? dto.getAnimationsEnabled() : true);
        preference.setSoundEnabled(dto.getSoundEnabled() != null ? dto.getSoundEnabled() : true);
        preference.setLanguage(dto.getLanguage() != null ? dto.getLanguage() : "en");
        preference.setAccessibilityFeatures(joinFeatures(dto.getAccessibilityFeatures()));

        logger.info("Saving to database...");
        preference = themePreferenceRepository.save(preference);
        logger.info("Saved successfully with id: {}", preference.getId());
        return convertToDTO(preference);
    }

    public List<CustomThemeDTO> getUserCustomThemes(String userEmail) {
        List<CustomTheme> themes = customThemeRepository.findByUserEmail(userEmail);
        return themes.stream()
                .map(this::convertThemeToDTO)
                .collect(Collectors.toList());
    }

    @Transactional
    public CustomThemeDTO createCustomTheme(String userEmail, CustomThemeDTO dto) {
        CustomTheme theme = new CustomTheme(userEmail, dto.getThemeId(), dto.getThemeName());
        theme.setDescription(dto.getDescription());
        theme.setPrimaryColor(dto.getPrimaryColor());
        theme.setSecondaryColor(dto.getSecondaryColor());
        theme.setBackgroundColor(dto.getBackgroundColor());
        theme.setAccentColor(dto.getAccentColor());
        theme.setCardBgColor(dto.getCardBgColor());
        theme.setBorderColor(dto.getBorderColor());

        theme = customThemeRepository.save(theme);
        return convertThemeToDTO(theme);
    }

    @Transactional
    public void deleteCustomTheme(String userEmail, String themeId) {
        customThemeRepository.deleteByUserEmailAndThemeId(userEmail, themeId);
    }

    private UserThemePreference createDefaultPreference(String userEmail) {
        UserThemePreference preference = new UserThemePreference(userEmail);
        return themePreferenceRepository.save(preference);
    }

    private ThemePreferenceDTO convertToDTO(UserThemePreference preference) {
        return new ThemePreferenceDTO(
                preference.getUserEmail(),
                preference.getSelectedThemeId(),
                preference.getFontSize(),
                preference.getAnimationsEnabled(),
                preference.getSoundEnabled(),
                preference.getLanguage() != null ? preference.getLanguage() : "en",
                splitFeatures(preference.getAccessibilityFeatures())
        );
    }

    // stored as csv, handed back out as a list
    private String joinFeatures(List<String> features) {
        if (features == null || features.isEmpty()) return "";
        return features.stream()
                .filter(f -> f != null && !f.isBlank())
                .map(String::trim)
                .distinct()
                .collect(Collectors.joining(","));
    }

    private List<String> splitFeatures(String csv) {
        if (csv == null || csv.isBlank()) return List.of();
        return Arrays.stream(csv.split(","))
                .map(String::trim)
                .filter(f -> !f.isEmpty())
                .collect(Collectors.toList());
    }

    private CustomThemeDTO convertThemeToDTO(CustomTheme theme) {
        return new CustomThemeDTO(
                theme.getThemeId(),
                theme.getThemeName(),
                theme.getDescription(),
                theme.getPrimaryColor(),
                theme.getSecondaryColor(),
                theme.getBackgroundColor(),
                theme.getAccentColor(),
                theme.getCardBgColor(),
                theme.getBorderColor()
        );
    }
}
