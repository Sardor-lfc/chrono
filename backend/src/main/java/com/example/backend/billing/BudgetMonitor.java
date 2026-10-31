package com.example.backend.billing;

import java.util.List;
import java.util.Optional;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.backend.ActivityEntry;
import com.example.backend.ActivityEntryRepository;
import com.example.backend.ProjectEntry;
import com.example.backend.ProjectEntryRepository;
import com.example.backend.notification.NotificationService;
import com.example.backend.notification.NotificationType;
import com.example.backend.time.TimeMath;

// recomputes spent hours from tracked entries and warns as the budget runs down, so you
// don't find out you went over after the invoice has already gone out
@Service
public class BudgetMonitor {

    private static final Logger log = LoggerFactory.getLogger(BudgetMonitor.class);

    static final int[] THRESHOLDS = {50, 80, 100};

    private final ActivityEntryRepository activities;
    private final ProjectEntryRepository projects;
    private final BudgetAlertRepository alerts;
    private final NotificationService notifications;

    public BudgetMonitor(ActivityEntryRepository activities,
                         ProjectEntryRepository projects,
                         BudgetAlertRepository alerts,
                         NotificationService notifications) {
        this.activities = activities;
        this.projects = projects;
        this.alerts = alerts;
        this.notifications = notifications;
    }

    @Transactional
    @CacheEvict(value = "projects", key = "#userEmail")
    public void recalculate(String userEmail, String projectName) {
        if (projectName == null || projectName.isBlank()) return;

        Optional<ProjectEntry> match = projects.findByUserEmailWithFilters(userEmail, null, null).stream()
                .filter(p -> projectName.equalsIgnoreCase(p.getName()))
                .findFirst();
        if (match.isEmpty()) return;

        ProjectEntry project = match.get();
        List<ActivityEntry> tracked = activities.findByProjectName(userEmail, projectName);

        double hours = 0;
        double billed = 0;
        for (ActivityEntry entry : tracked) {
            hours += entry.durationHours();
            billed += entry.billableAmount();
        }

        project.setTimeSpent(TimeMath.roundHours(hours));
        project.setBudgetUsed(Math.round(billed * 100.0) / 100.0);
        projects.save(project);

        checkThresholds(project, hours);
    }

    private void checkThresholds(ProjectEntry project, double hoursSpent) {
        Integer budget = project.getBudgetHours();
        if (budget == null || budget <= 0) return;

        int percent = (int) Math.floor(hoursSpent / budget * 100);

        // dropping back under a threshold (an entry was deleted or moved) clears the alert
        // so it can fire again if the project climbs past it a second time
        for (int threshold : THRESHOLDS) {
            if (percent < threshold) {
                alerts.deleteByProjectIdAndThresholdGreaterThanEqual(project.getId(), threshold);
                break;
            }
        }

        int crossed = 0;
        for (int threshold : THRESHOLDS) {
            if (percent >= threshold) crossed = threshold;
        }
        if (crossed == 0) return;

        if (alerts.existsByProjectIdAndThreshold(project.getId(), crossed)) return;

        alerts.save(new BudgetAlert(project.getUserEmail(), project.getId(), crossed));
        notifications.notifySystem(
                project.getUserEmail(),
                NotificationType.BUDGET_WARNING,
                titleFor(crossed, project.getName()),
                messageFor(crossed, percent, hoursSpent, budget),
                "project",
                project.getId());

        log.info("Budget alert {}% fired for project {} ({})", crossed, project.getName(), project.getUserEmail());
    }

    private String titleFor(int threshold, String projectName) {
        if (threshold >= 100) return "Budget used up on " + projectName;
        return threshold + "% of budget used on " + projectName;
    }

    private String messageFor(int threshold, int percent, double hoursSpent, int budget) {
        String spent = TimeMath.roundHours(hoursSpent) + "h of " + budget + "h";
        if (threshold >= 100) {
            return "You have logged " + spent + " (" + percent + "%). Anything past this point is over budget.";
        }
        return "You have logged " + spent + " (" + percent + "%). Worth checking the scope before it runs out.";
    }
}
