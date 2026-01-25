package com.example.demo.dto;

public class CustomThemeDTO {
    private String themeId;
    private String themeName;
    private String description;
    private String primaryColor;
    private String secondaryColor;
    private String backgroundColor;
    private String accentColor;
    private String cardBgColor;
    private String borderColor;

    public CustomThemeDTO() {}

    public CustomThemeDTO(String themeId, String themeName, String description,
                         String primaryColor, String secondaryColor,
                         String backgroundColor, String accentColor,
                         String cardBgColor, String borderColor) {
        this.themeId = themeId;
        this.themeName = themeName;
        this.description = description;
        this.primaryColor = primaryColor;
        this.secondaryColor = secondaryColor;
        this.backgroundColor = backgroundColor;
        this.accentColor = accentColor;
        this.cardBgColor = cardBgColor;
        this.borderColor = borderColor;
    }

    // Getters and Setters
    public String getThemeId() {
        return themeId;
    }

    public void setThemeId(String themeId) {
        this.themeId = themeId;
    }

    public String getThemeName() {
        return themeName;
    }

    public void setThemeName(String themeName) {
        this.themeName = themeName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getPrimaryColor() {
        return primaryColor;
    }

    public void setPrimaryColor(String primaryColor) {
        this.primaryColor = primaryColor;
    }

    public String getSecondaryColor() {
        return secondaryColor;
    }

    public void setSecondaryColor(String secondaryColor) {
        this.secondaryColor = secondaryColor;
    }

    public String getBackgroundColor() {
        return backgroundColor;
    }

    public void setBackgroundColor(String backgroundColor) {
        this.backgroundColor = backgroundColor;
    }

    public String getAccentColor() {
        return accentColor;
    }

    public void setAccentColor(String accentColor) {
        this.accentColor = accentColor;
    }

    public String getCardBgColor() {
        return cardBgColor;
    }

    public void setCardBgColor(String cardBgColor) {
        this.cardBgColor = cardBgColor;
    }

    public String getBorderColor() {
        return borderColor;
    }

    public void setBorderColor(String borderColor) {
        this.borderColor = borderColor;
    }
}
