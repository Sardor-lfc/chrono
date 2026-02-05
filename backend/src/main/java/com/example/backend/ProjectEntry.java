package com.example.backend;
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
public class ProjectEntry {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "user_email", nullable = false)
    private String userEmail;
    @Column(nullable = false)
    private String name;
    @Column(name = "budget_hours")
    private Integer budgetHours;
    @Column(name = "client")
    private String client;

    // Project tasks - using EAGER fetch because we always need tasks when loading a project
    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<ProjectTask> projectTasks = new ArrayList<>();

    // Project comments - using EAGER fetch to avoid LazyInitializationException with open-in-view=false
    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<ProjectComment> projectComments = new ArrayList<>();

    // Deprecated: old CSV string storage - kept for migration purposes
    @Deprecated
    @Column(name = "tasks", columnDefinition = "TEXT")
    private String tasks;
    @Column(name = "hourly_rate")
    private Double hourlyRate;
    @Column(name = "team")
    private String team;
    @Column(name = "status")
    private String status; // "in-progress" or "completed"
    @Column(name = "last_activity")
    private String lastActivity;
    @Column(name = "time_spent")
    private Double timeSpent; // in hours
    @Column(name = "budget_used")
    private Double budgetUsed; // in currency
    @Column(name = "created_at")
    private LocalDateTime createdAt;
    @Column(name = "updated_at")
    private LocalDateTime updatedAt;
    
    // Legacy fields for backward compatibility
    private String startTime;
    private String endTime;
    private String project;
    private String description;

    @Column(name = "entry_date")
    private LocalDate entryDate;

    public ProjectEntry() {
        this.createdAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        this.status = "in-progress";
        this.timeSpent = 0.0;
        this.budgetUsed = 0.0;
        this.lastActivity = LocalDateTime.now().toString();
        this.entryDate = LocalDate.now();
    }

    public ProjectEntry(String name, Integer budgetHours, String client, String tasks,
                       Double hourlyRate, String team) {
        this();
        this.name = name;
        this.budgetHours = budgetHours;
        this.client = client;
        this.tasks = tasks;
        this.hourlyRate = hourlyRate;
        this.team = team;
    }

    // Helper methods for managing the projectTasks relationship
    public void addTask(ProjectTask task) {
        projectTasks.add(task);
        task.setProject(this);
    }

    public void removeTask(ProjectTask task) {
        projectTasks.remove(task);
        task.setProject(null);
    }

    public void setProjectTasksFromNames(List<String> taskNames) {
        // Clear existing tasks
        projectTasks.clear();

        // Add new tasks
        if (taskNames != null) {
            for (int i = 0; i < taskNames.size(); i++) {
                ProjectTask task = new ProjectTask(taskNames.get(i), this, i);
                projectTasks.add(task);
            }
        }
    }

    public List<String> getProjectTaskNames() {
        return projectTasks.stream()
                .sorted((t1, t2) -> {
                    // Sort by taskOrder if available, otherwise by id
                    if (t1.getTaskOrder() != null && t2.getTaskOrder() != null) {
                        return t1.getTaskOrder().compareTo(t2.getTaskOrder());
                    }
                    return 0;
                })
                .map(ProjectTask::getTaskName)
                .toList();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public Integer getBudgetHours() {
        return budgetHours;
    }

    public void setBudgetHours(Integer budgetHours) {
        this.budgetHours = budgetHours;
    }

    public String getClient() {
        return client;
    }

    public void setClient(String client) {
        this.client = client;
    }

    @Deprecated
    public String getTasks() {
        return tasks;
    }

    @Deprecated
    public void setTasks(String tasks) {
        this.tasks = tasks;
    }

    public List<ProjectTask> getProjectTasks() {
        return projectTasks;
    }

    public void setProjectTasks(List<ProjectTask> projectTasks) {
        this.projectTasks = projectTasks;
    }

    public List<ProjectComment> getProjectComments() {
        return projectComments;
    }

    public void setProjectComments(List<ProjectComment> projectComments) {
        this.projectComments = projectComments;
    }

    public Double getHourlyRate() {
        return hourlyRate;
    }

    public void setHourlyRate(Double hourlyRate) {
        this.hourlyRate = hourlyRate;
    }

    public String getTeam() {
        return team;
    }

    public void setTeam(String team) {
        this.team = team;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
        this.updatedAt = LocalDateTime.now();
    }

    public String getLastActivity() {
        return lastActivity;
    }

    public void setLastActivity(String lastActivity) {
        this.lastActivity = lastActivity;
    }

    public Double getTimeSpent() {
        return timeSpent;
    }

    public void setTimeSpent(Double timeSpent) {
        this.timeSpent = timeSpent;
        this.updatedAt = LocalDateTime.now();
    }

    public Double getBudgetUsed() {
        return budgetUsed;
    }

    public void setBudgetUsed(Double budgetUsed) {
        this.budgetUsed = budgetUsed;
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

    // Legacy getters and setters for backward compatibility
    public String getStartTime() {
        return startTime;
    }

    public void setStartTime(String startTime) {
        this.startTime = startTime;
    }

    public String getEndTime() {
        return endTime;
    }

    public void setEndTime(String endTime) {
        this.endTime = endTime;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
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
}
