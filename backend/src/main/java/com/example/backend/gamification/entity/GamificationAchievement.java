package com.example.backend.gamification.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;

@Entity
@Table(
        name = "gamification_achievements",
        uniqueConstraints = @UniqueConstraint(name = "uk_gamification_achievement_code", columnNames = "code")
)
public class GamificationAchievement {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true)
    private String code;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false, length = 512)
    private String description;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AchievementType type;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AchievementRarity rarity;

    @Column(nullable = false)
    private String category;

    @Column(name = "icon_key", nullable = false)
    private String iconKey;

    @Column(name = "target_value", nullable = false)
    private Integer targetValue;

    @Column(name = "points_reward", nullable = false)
    private Integer pointsReward;

    @Column(nullable = false)
    private boolean repeatable = false;

    protected GamificationAchievement() {
    }

    public GamificationAchievement(
            String code,
            String title,
            String description,
            AchievementType type,
            AchievementRarity rarity,
            String category,
            String iconKey,
            Integer targetValue,
            Integer pointsReward,
            boolean repeatable
    ) {
        this.code = code;
        this.title = title;
        this.description = description;
        this.type = type;
        this.rarity = rarity;
        this.category = category;
        this.iconKey = iconKey;
        this.targetValue = targetValue;
        this.pointsReward = pointsReward;
        this.repeatable = repeatable;
    }

    public Long getId() {
        return id;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public AchievementType getType() {
        return type;
    }

    public void setType(AchievementType type) {
        this.type = type;
    }

    public AchievementRarity getRarity() {
        return rarity;
    }

    public void setRarity(AchievementRarity rarity) {
        this.rarity = rarity;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getIconKey() {
        return iconKey;
    }

    public void setIconKey(String iconKey) {
        this.iconKey = iconKey;
    }

    public Integer getTargetValue() {
        return targetValue;
    }

    public void setTargetValue(Integer targetValue) {
        this.targetValue = targetValue;
    }

    public Integer getPointsReward() {
        return pointsReward;
    }

    public void setPointsReward(Integer pointsReward) {
        this.pointsReward = pointsReward;
    }

    public boolean isRepeatable() {
        return repeatable;
    }

    public void setRepeatable(boolean repeatable) {
        this.repeatable = repeatable;
    }
}

