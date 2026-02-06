package com.example.backend;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

public class DailyPlanDTO {

    private Long id;
    private String userEmail;
    private LocalDate planDate;
    private String summary;
    private Double totalPlannedHours;
    private String status;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<DailyPlanBlockDTO> blocks;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }

    public LocalDate getPlanDate() { return planDate; }
    public void setPlanDate(LocalDate planDate) { this.planDate = planDate; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }

    public Double getTotalPlannedHours() { return totalPlannedHours; }
    public void setTotalPlannedHours(Double totalPlannedHours) { this.totalPlannedHours = totalPlannedHours; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public List<DailyPlanBlockDTO> getBlocks() { return blocks; }
    public void setBlocks(List<DailyPlanBlockDTO> blocks) { this.blocks = blocks; }
}
