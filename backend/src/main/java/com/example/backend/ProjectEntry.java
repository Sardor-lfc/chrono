package com.example.backend;

import com.example.backend.notification.Commentable;
import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "project_entries", indexes = {
    @Index(name = "idx_project_status", columnList = "status"),
    @Index(name = "idx_project_client", columnList = "client"),
    @Index(name = "idx_project_team", columnList = "team"),
    @Index(name = "idx_project_created_at", columnList = "created_at"),
    @Index(name = "idx_project_user_email", columnList = "user_email")
})
public class ProjectEntry implements Commentable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email")
    private String userEmail;

    @Column(nullable = false)
    private String name;

    @Column(name = "budget_hours")
    private Integer budgetHours;

    @Column(name = "client")
    private String client;

    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<ProjectTask> projectTasks = new ArrayList<>();

    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<ProjectComment> projectComments = new ArrayList<>();

    @Deprecated
    @Column(name = "tasks", columnDefinition = "TEXT")
    private String tasks;

    @Column(name = "hourly_rate")
    private Double hourlyRate;

    @Column(name = "team")
    private String team;

    @Convert(converter = ProjectStatusConverter.class)
    @Column(name = "status")
    private ProjectStatus status = ProjectStatus.IN_PROGRESS;

    @Column(name = "last_activity")
    private String lastActivity;

    @Column(name = "time_spent")
    private Double timeSpent = 0.0;

    @Column(name = "budget_used")
    private Double budgetUsed = 0.0;

    @Column(name = "created_at")
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    private String startTime;
    private String endTime;
    private String project;
    private String description;

    @Column(name = "entry_date")
    private LocalDate entryDate;

    public ProjectEntry() {
    }

    public ProjectEntry(String name, Integer budgetHours, String client, String tasks,
                        Double hourlyRate, String team) {
        this.name = name;
        this.budgetHours = budgetHours;
        this.client = client;
        this.tasks = tasks;
        this.hourlyRate = hourlyRate;
        this.team = team;
    }

    @PrePersist
    void onPersist() {
        LocalDateTime now = LocalDateTime.now();
        if (createdAt == null) createdAt = now;
        if (updatedAt == null) updatedAt = now;
        if (status == null) status = ProjectStatus.IN_PROGRESS;
        if (entryDate == null) entryDate = LocalDate.now();
        if (lastActivity == null) lastActivity = now.toString();
    }

    @PreUpdate
    void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

    public void complete() {
        this.status = ProjectStatus.COMPLETED;
        touchActivity();
    }

    public void reopen() {
        this.status = ProjectStatus.IN_PROGRESS;
        touchActivity();
    }

    public void assignOwner(String email) {
        this.userEmail = email;
    }

    public void rename(String newName) {
        this.name = newName;
        touchActivity();
    }

    public void recordTimeSpent(double hours) {
        this.timeSpent = hours;
        touchActivity();
    }

    public void recordBudgetUsed(double amount) {
        this.budgetUsed = amount;
        touchActivity();
    }

    public boolean isOverBudget() {
        if (budgetHours == null || hourlyRate == null) return false;
        double budgetTotal = budgetHours * hourlyRate;
        return budgetUsed != null && budgetUsed > budgetTotal;
    }

    private void touchActivity() {
        this.lastActivity = LocalDateTime.now().toString();
    }

    public void addTask(ProjectTask task) {
        projectTasks.add(task);
        task.setProject(this);
    }

    public void removeTask(ProjectTask task) {
        projectTasks.remove(task);
        task.setProject(null);
    }

    public void replaceTasks(List<String> taskNames) {
        projectTasks.clear();
        if (taskNames == null) return;
        for (int i = 0; i < taskNames.size(); i++) {
            projectTasks.add(new ProjectTask(taskNames.get(i), this, i));
        }
    }

    public List<String> getProjectTaskNames() {
        return projectTasks.stream()
                .sorted((a, b) -> {
                    if (a.getTaskOrder() != null && b.getTaskOrder() != null) {
                        return a.getTaskOrder().compareTo(b.getTaskOrder());
                    }
                    return 0;
                })
                .map(ProjectTask::getTaskName)
                .toList();
    }

    @Override
    public String entityType() {
        return "project";
    }

    @Override
    public Long entityId() {
        return id;
    }

    @Override
    public String displayLabel() {
        return name != null && !name.isBlank() ? name : "Project #" + id;
    }

    @Deprecated
    public void setProjectTasksFromNames(List<String> taskNames) {
        replaceTasks(taskNames);
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public Integer getBudgetHours() { return budgetHours; }
    public void setBudgetHours(Integer budgetHours) { this.budgetHours = budgetHours; }

    public String getClient() { return client; }
    public void setClient(String client) { this.client = client; }

    @Deprecated
    public String getTasks() { return tasks; }

    @Deprecated
    public void setTasks(String tasks) { this.tasks = tasks; }

    public List<ProjectTask> getProjectTasks() { return projectTasks; }
    public void setProjectTasks(List<ProjectTask> projectTasks) { this.projectTasks = projectTasks; }

    public List<ProjectComment> getProjectComments() { return projectComments; }
    public void setProjectComments(List<ProjectComment> projectComments) { this.projectComments = projectComments; }

    public Double getHourlyRate() { return hourlyRate; }
    public void setHourlyRate(Double hourlyRate) { this.hourlyRate = hourlyRate; }

    public String getTeam() { return team; }
    public void setTeam(String team) { this.team = team; }

    public ProjectStatus getStatus() { return status; }

    public String getLastActivity() { return lastActivity; }
    public void setLastActivity(String lastActivity) { this.lastActivity = lastActivity; }

    public Double getTimeSpent() { return timeSpent; }
    public void setTimeSpent(Double timeSpent) { this.timeSpent = timeSpent; }

    public Double getBudgetUsed() { return budgetUsed; }
    public void setBudgetUsed(Double budgetUsed) { this.budgetUsed = budgetUsed; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public String getStartTime() { return startTime; }
    public void setStartTime(String startTime) { this.startTime = startTime; }

    public String getEndTime() { return endTime; }
    public void setEndTime(String endTime) { this.endTime = endTime; }

    public String getProject() { return project; }
    public void setProject(String project) { this.project = project; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public LocalDate getEntryDate() { return entryDate; }
    public void setEntryDate(LocalDate entryDate) { this.entryDate = entryDate; }

    public String getUserEmail() { return userEmail; }
    public void setUserEmail(String userEmail) { this.userEmail = userEmail; }
}
