package com.example.backend;

import com.example.backend.time.TimeMath;
import jakarta.persistence.*;
import java.time.Instant;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.ZoneId;

@Entity
@Table(name = "activity_entries", indexes = {
    @Index(name = "idx_activity_user_email", columnList = "user_email"),
    @Index(name = "idx_activity_entry_date", columnList = "entry_date"),
    @Index(name = "idx_activity_invoice", columnList = "invoice_id"),
    @Index(name = "idx_activity_start_instant", columnList = "start_instant")
})
public class ActivityEntry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email")
    private String userEmail;

    @Column(name = "start_time", nullable = false)
    private String startTime;

    @Column(name = "end_time", nullable = false)
    private String endTime;

    @Column(name = "category", nullable = false)
    private String category;

    @Column(name = "entry_date")
    private LocalDate entryDate;

    @Column(name = "project_name")
    private String projectName;

    @Column(name = "client_name")
    private String clientName;

    @Column(name = "description", columnDefinition = "TEXT")
    private String description;

    @Column(name = "billable", nullable = false)
    private boolean billable = false;

    // rate at the time the entry was recorded, so raising a client's rate next year doesn't
    // silently rewrite what you already invoiced
    @Column(name = "rate_snapshot")
    private Double rateSnapshot;

    @Column(name = "invoice_id")
    private Long invoiceId;

    @Column(name = "start_instant")
    private Instant startInstant;

    @Column(name = "end_instant")
    private Instant endInstant;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    public ActivityEntry() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        this.entryDate = LocalDate.now();
    }

    public ActivityEntry(String startTime, String endTime, String category) {
        this();
        this.startTime = startTime;
        this.endTime = endTime;
        this.category = category;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getStartTime() {
        return startTime;
    }

    public void setStartTime(String startTime) {
        this.startTime = startTime;
        this.updatedAt = LocalDateTime.now();
    }

    public String getEndTime() {
        return endTime;
    }

    public void setEndTime(String endTime) {
        this.endTime = endTime;
        this.updatedAt = LocalDateTime.now();
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
        this.updatedAt = LocalDateTime.now();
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

    public LocalDate getEntryDate() {
        return entryDate;
    }

    public void setEntryDate(LocalDate entryDate) {
        this.entryDate = entryDate;
    }

    public String getUserEmail() {
        return userEmail;
    }

    public void setUserEmail(String userEmail) {
        this.userEmail = userEmail;
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public String getClientName() {
        return clientName;
    }

    public void setClientName(String clientName) {
        this.clientName = clientName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public boolean isBillable() {
        return billable;
    }

    public void setBillable(boolean billable) {
        this.billable = billable;
    }

    public Double getRateSnapshot() {
        return rateSnapshot;
    }

    public void setRateSnapshot(Double rateSnapshot) {
        this.rateSnapshot = rateSnapshot;
    }

    public Long getInvoiceId() {
        return invoiceId;
    }

    public void setInvoiceId(Long invoiceId) {
        this.invoiceId = invoiceId;
    }

    public Instant getStartInstant() {
        return startInstant;
    }

    public void setStartInstant(Instant startInstant) {
        this.startInstant = startInstant;
    }

    public Instant getEndInstant() {
        return endInstant;
    }

    public void setEndInstant(Instant endInstant) {
        this.endInstant = endInstant;
    }

    public double durationHours() {
        return TimeMath.hoursBetween(startTime, endTime);
    }

    public double billableAmount() {
        if (!billable || rateSnapshot == null) return 0;
        return durationHours() * rateSnapshot;
    }

    // the HH:mm strings stay the source of truth since the whole frontend reads them, these
    // are derived so the db can range-filter without parsing text
    public void syncInstants(ZoneId zone) {
        this.startInstant = TimeMath.startInstant(entryDate, startTime, zone);
        this.endInstant = TimeMath.endInstant(entryDate, startTime, endTime, zone);
    }
} 