package com.example.backend;

import java.time.LocalDateTime;

public class PaymentMethodDTO {
    private Long id;
    private String userId;
    private String cardType;
    private String cardBrand;
    private String lastFour;
    private Integer expiryMonth;
    private Integer expiryYear;
    private String cardholderName;
    private Boolean isPrimary;
    private Boolean isActive;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Default constructor
    public PaymentMethodDTO() {}

    // Constructor with all fields
    public PaymentMethodDTO(Long id, String userId, String cardType, String cardBrand, 
                           String lastFour, Integer expiryMonth, Integer expiryYear, 
                           String cardholderName, Boolean isPrimary, Boolean isActive,
                           LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.id = id;
        this.userId = userId;
        this.cardType = cardType;
        this.cardBrand = cardBrand;
        this.lastFour = lastFour;
        this.expiryMonth = expiryMonth;
        this.expiryYear = expiryYear;
        this.cardholderName = cardholderName;
        this.isPrimary = isPrimary;
        this.isActive = isActive;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getCardType() {
        return cardType;
    }

    public void setCardType(String cardType) {
        this.cardType = cardType;
    }

    public String getCardBrand() {
        return cardBrand;
    }

    public void setCardBrand(String cardBrand) {
        this.cardBrand = cardBrand;
    }

    public String getLastFour() {
        return lastFour;
    }

    public void setLastFour(String lastFour) {
        this.lastFour = lastFour;
    }

    public Integer getExpiryMonth() {
        return expiryMonth;
    }

    public void setExpiryMonth(Integer expiryMonth) {
        this.expiryMonth = expiryMonth;
    }

    public Integer getExpiryYear() {
        return expiryYear;
    }

    public void setExpiryYear(Integer expiryYear) {
        this.expiryYear = expiryYear;
    }

    public String getCardholderName() {
        return cardholderName;
    }

    public void setCardholderName(String cardholderName) {
        this.cardholderName = cardholderName;
    }

    public Boolean getIsPrimary() {
        return isPrimary;
    }

    public void setIsPrimary(Boolean isPrimary) {
        this.isPrimary = isPrimary;
    }

    public Boolean getIsActive() {
        return isActive;
    }

    public void setIsActive(Boolean isActive) {
        this.isActive = isActive;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }

    // Computed property for frontend compatibility
    public String getExpiryDate() {
        if (expiryMonth != null && expiryYear != null) {
            return String.format("%02d/%02d", expiryMonth, expiryYear % 100);
        }
        return null;
    }

    // Convert from Entity to DTO
    public static PaymentMethodDTO fromEntity(PaymentMethod entity) {
        PaymentMethodDTO dto = new PaymentMethodDTO();
        dto.setId(entity.getId());
        dto.setUserId(entity.getUserId());
        dto.setCardType(entity.getCardType());
        dto.setCardBrand(entity.getCardBrand());
        dto.setLastFour(entity.getLastFour());
        dto.setExpiryMonth(entity.getExpiryMonth());
        dto.setExpiryYear(entity.getExpiryYear());
        dto.setCardholderName(entity.getCardholderName());
        dto.setIsPrimary(entity.getIsPrimary());
        dto.setIsActive(entity.getIsActive());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        return dto;
    }

    // Convert from DTO to Entity
    public PaymentMethod toEntity() {
        PaymentMethod entity = new PaymentMethod();
        entity.setId(this.id);
        entity.setUserId(this.userId);
        entity.setCardType(this.cardType);
        entity.setCardBrand(this.cardBrand);
        entity.setLastFour(this.lastFour);
        entity.setExpiryMonth(this.expiryMonth);
        entity.setExpiryYear(this.expiryYear);
        entity.setCardholderName(this.cardholderName);
        entity.setIsPrimary(this.isPrimary != null ? this.isPrimary : false);
        entity.setIsActive(this.isActive != null ? this.isActive : true);
        entity.setCreatedAt(this.createdAt);
        entity.setUpdatedAt(this.updatedAt);
        return entity;
    }

    @Override
    public String toString() {
        return "PaymentMethodDTO{" +
                "id=" + id +
                ", userId='" + userId + '\'' +
                ", cardType='" + cardType + '\'' +
                ", cardBrand='" + cardBrand + '\'' +
                ", lastFour='" + lastFour + '\'' +
                ", expiryMonth=" + expiryMonth +
                ", expiryYear=" + expiryYear +
                ", cardholderName='" + cardholderName + '\'' +
                ", isPrimary=" + isPrimary +
                ", isActive=" + isActive +
                ", createdAt=" + createdAt +
                ", updatedAt=" + updatedAt +
                '}';
    }
}