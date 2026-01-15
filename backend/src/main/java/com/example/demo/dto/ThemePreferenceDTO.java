package com.example.demo.dto;

public class ThemePreferenceDTO {
    private String userEmail;
    private String selectedThemeId;
    private Integer fontSize;
    private Boolean animationsEnabled;
    private Boolean soundEnabled;
    private String language;

    public ThemePreferenceDTO() {}

    public ThemePreferenceDTO(String userEmail, String selectedThemeId, Integer fontSize,
                             Boolean animationsEnabled, Boolean soundEnabled, String language) {
        this.userEmail = userEmail;
        this.selectedThemeId = selectedThemeId;
        this.fontSize = fontSize;
        this.animationsEnabled = animationsEnabled;
        this.soundEnabled = soundEnabled;
        this.language = language;
    }

    // Getters and Setters
    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public String getSelectedThemeId() {
        return selectedThemeId;
    }

    public void setSelectedThemeId(String selectedThemeId) {
        this.selectedThemeId = selectedThemeId;
    }

    public Integer getFontSize() {
        return fontSize;
    }

    public void setFontSize(Integer fontSize) {
        this.fontSize = fontSize;
    }

    public Boolean getAnimationsEnabled() {
        return animationsEnabled;
    }

    public void setAnimationsEnabled(Boolean animationsEnabled) {
        this.animationsEnabled = animationsEnabled;
    }

    public Boolean getSoundEnabled() {
        return soundEnabled;
    }

    public void setSoundEnabled(Boolean soundEnabled) {
        this.soundEnabled = soundEnabled;
    }

    public String getLanguage() {
        return language;
    }

    public void setLanguage(String language) {
        this.language = language;
    }
}
