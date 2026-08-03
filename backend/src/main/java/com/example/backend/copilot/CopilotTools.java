package com.example.backend.copilot;

import java.time.LocalDate;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import com.example.backend.ActivityEntry;
import com.example.backend.ActivityEntryRepository;
import com.example.backend.ActivityService;
import com.example.backend.ProjectEntry;
import com.example.backend.ProjectEntryRepository;
import com.example.backend.TaskEntry;
import com.example.backend.TaskEntryRepository;
import com.example.backend.exception.ConflictException;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.invoice.ClientInvoice;
import com.example.backend.invoice.InvoiceDTOs.GenerateRequest;
import com.example.backend.invoice.InvoiceDTOs.UnbilledGroup;
import com.example.backend.invoice.InvoiceDTOs.UnbilledPreview;
import com.example.backend.invoice.InvoiceService;
import com.example.backend.review.WeeklyReviewService;
import com.example.backend.review.WeeklyReviewService.DayReview;
import com.example.backend.review.WeeklyReviewService.WeekReview;
import com.example.backend.time.TimeMath;
import com.example.backend.time.UserZone;
import com.example.backend.timer.StartTimerRequest;
import com.example.backend.timer.TimerDTO;
import com.example.backend.timer.TimerService;
import com.fasterxml.jackson.databind.JsonNode;

/**
 * The set of actions the copilot agent is allowed to take. {@link #specs()}
 * describes them to the model and {@link #run} executes whatever the model
 * decided to call. Everything is scoped to the caller's email so the agent can
 * never read or touch another user's data.
 *
 * Reads return plain text the model can summarise. Writes also return a
 * {@link CopilotAction} so the controller can report exactly what changed.
 */
@Component
public class CopilotTools {

    private static final Logger log = LoggerFactory.getLogger(CopilotTools.class);

    private final ProjectEntryRepository projectRepo;
    private final TaskEntryRepository taskRepo;
    private final ActivityEntryRepository activityRepo;
    private final ActivityService activityService;
    private final TimerService timerService;
    private final InvoiceService invoiceService;
    private final WeeklyReviewService reviewService;
    private final UserZone zones;

    public CopilotTools(ProjectEntryRepository projectRepo,
                        TaskEntryRepository taskRepo,
                        ActivityEntryRepository activityRepo,
                        ActivityService activityService,
                        TimerService timerService,
                        InvoiceService invoiceService,
                        WeeklyReviewService reviewService,
                        UserZone zones) {
        this.projectRepo = projectRepo;
        this.taskRepo = taskRepo;
        this.activityRepo = activityRepo;
        this.activityService = activityService;
        this.timerService = timerService;
        this.invoiceService = invoiceService;
        this.reviewService = reviewService;
        this.zones = zones;
    }

    public record ToolResult(String content, CopilotAction action) {
        static ToolResult text(String content) { return new ToolResult(content, null); }
        static ToolResult done(String content, CopilotAction action) { return new ToolResult(content, action); }
    }

    public List<Map<String, Object>> specs() {
        return List.of(
            function("list_projects",
                "List the user's projects with status, budget and time spent.",
                schema(Map.of(), List.of())),

            function("list_tasks",
                "List the user's tasks. Optionally filter by status or project name. Use this to find a task id before updating it.",
                schema(Map.of(
                    "status", prop("string", "Filter by status: 'In Progress' or 'Completed'. Omit for all."),
                    "project", prop("string", "Filter by project name. Omit for all.")
                ), List.of())),

            function("log_time",
                "Record a block of tracked time for the user. Confirm the details with the user before calling this.",
                schema(Map.of(
                    "category", prop("string", "What the time was spent on, e.g. 'Frontend development'."),
                    "startTime", prop("string", "Start time in 24h HH:mm format."),
                    "endTime", prop("string", "End time in 24h HH:mm format."),
                    "date", prop("string", "Date in YYYY-MM-DD. Defaults to today if omitted."),
                    "projectName", prop("string", "Project the time belongs to, if they named one."),
                    "billable", prop("boolean", "Whether these hours are billable to a client.")
                ), List.of("category", "startTime", "endTime"))),

            function("create_task",
                "Create a new task for the user. Confirm the name and project with the user before calling this.",
                schema(Map.of(
                    "taskName", prop("string", "Short task title."),
                    "project", prop("string", "Project the task belongs to."),
                    "hoursToSpend", prop("number", "Estimated hours for the task."),
                    "team", prop("string", "Team or person responsible."),
                    "description", prop("string", "Optional longer description.")
                ), List.of("taskName"))),

            function("update_task_status",
                "Mark an existing task as 'In Progress' or 'Completed'. Look up the task id with list_tasks first.",
                schema(Map.of(
                    "taskId", prop("integer", "Id of the task to update."),
                    "status", prop("string", "New status: 'In Progress' or 'Completed'.")
                ), List.of("taskId", "status"))),

            function("start_timer",
                "Start tracking time right now. Use this when the user says they are starting work on something.",
                schema(Map.of(
                    "category", prop("string", "What they are working on, e.g. 'Frontend development'."),
                    "projectName", prop("string", "Project the work belongs to, if they named one."),
                    "billable", prop("boolean", "Whether these hours are billable to a client."),
                    "description", prop("string", "Optional note about what they are doing.")
                ), List.of("category"))),

            function("stop_timer",
                "Stop the running timer and save the elapsed time as a tracked entry.",
                schema(Map.of(), List.of())),

            function("timer_status",
                "Check whether a timer is running and how long it has been going.",
                schema(Map.of(), List.of())),

            function("week_summary",
                "Summarise a week of tracked time, including days that look empty or short and hours that cannot be invoiced.",
                schema(Map.of(
                    "weekStart", prop("string", "Any date inside the week, YYYY-MM-DD. Defaults to this week.")
                ), List.of())),

            function("unbilled_hours",
                "Show the hours for a client that are billable but have not been invoiced yet. Use before drafting an invoice.",
                schema(Map.of(
                    "client", prop("string", "Client name. Omit for all clients."),
                    "from", prop("string", "Start of the period, YYYY-MM-DD. Defaults to the start of this month."),
                    "to", prop("string", "End of the period, YYYY-MM-DD. Defaults to today.")
                ), List.of())),

            function("draft_invoice",
                "Raise a draft invoice for a client from their unbilled hours. Always show the user unbilled_hours and get their confirmation first.",
                schema(Map.of(
                    "client", prop("string", "Client to bill."),
                    "from", prop("string", "Start of the period, YYYY-MM-DD."),
                    "to", prop("string", "End of the period, YYYY-MM-DD."),
                    "notes", prop("string", "Optional note to put on the invoice.")
                ), List.of("client", "from", "to")))
        );
    }

    public ToolResult run(String name, JsonNode args, String userEmail) {
        log.info("Agent tool '{}' for {}", name, userEmail);
        return switch (name) {
            case "list_projects" -> listProjects(userEmail);
            case "list_tasks" -> listTasks(args, userEmail);
            case "log_time" -> logTime(args, userEmail);
            case "create_task" -> createTask(args, userEmail);
            case "update_task_status" -> updateTaskStatus(args, userEmail);
            case "start_timer" -> startTimer(args, userEmail);
            case "stop_timer" -> stopTimer(userEmail);
            case "timer_status" -> timerStatus(userEmail);
            case "week_summary" -> weekSummary(args, userEmail);
            case "unbilled_hours" -> unbilledHours(args, userEmail);
            case "draft_invoice" -> draftInvoice(args, userEmail);
            default -> ToolResult.text("Unknown tool: " + name);
        };
    }

    private ToolResult listProjects(String userEmail) {
        List<ProjectEntry> projects = projectRepo.findByUserEmailWithFilters(userEmail, null, null);
        if (projects.isEmpty()) return ToolResult.text("The user has no projects yet.");

        StringBuilder sb = new StringBuilder("Projects:\n");
        for (ProjectEntry p : projects) {
            sb.append("- ").append(p.getName());
            if (p.getClient() != null) sb.append(" (client: ").append(p.getClient()).append(")");
            sb.append(" — status ").append(p.getStatus() != null ? p.getStatus().wire() : "unknown");
            sb.append(", budget ").append(p.getBudgetHours() != null ? p.getBudgetHours() : 0).append("h");
            sb.append(", spent ").append(p.getTimeSpent() != null ? p.getTimeSpent() : 0).append("h\n");
        }
        return ToolResult.text(sb.toString());
    }

    private ToolResult listTasks(JsonNode args, String userEmail) {
        String status = text(args, "status");
        String project = text(args, "project");
        List<TaskEntry> tasks = taskRepo.findTasksWithFilters(userEmail, status, project);
        if (tasks.isEmpty()) return ToolResult.text("No matching tasks.");

        StringBuilder sb = new StringBuilder("Tasks:\n");
        for (TaskEntry t : tasks) {
            sb.append("- [#").append(t.getId()).append("] ").append(t.getTaskName());
            if (t.getProject() != null) sb.append(" — ").append(t.getProject());
            sb.append(", ").append(t.getStatus());
            if (t.getHoursToSpend() != null) sb.append(", ").append(t.getHoursToSpend()).append("h");
            sb.append("\n");
        }
        return ToolResult.text(sb.toString());
    }

    private ToolResult logTime(JsonNode args, String userEmail) {
        String category = text(args, "category");
        String start = text(args, "startTime");
        String end = text(args, "endTime");
        if (category == null || start == null || end == null) {
            return ToolResult.text("Missing category, startTime or endTime, can't log this.");
        }

        ActivityEntry entry = new ActivityEntry(start, end, category);
        entry.setProjectName(text(args, "projectName"));
        entry.setBillable(Boolean.TRUE.equals(flag(args, "billable")));
        String date = text(args, "date");
        if (date != null) {
            try {
                entry.setEntryDate(LocalDate.parse(date));
            } catch (Exception e) {
                return ToolResult.text("Couldn't read the date '" + date + "', expected YYYY-MM-DD.");
            }
        }

        ActivityEntry saved = activityService.create(entry, userEmail);
        String summary = "Logged " + category + " from " + start + " to " + end
                + " on " + saved.getEntryDate();
        return ToolResult.done(summary, new CopilotAction("log_time", summary, saved.getId()));
    }

    private ToolResult createTask(JsonNode args, String userEmail) {
        String taskName = text(args, "taskName");
        if (taskName == null) return ToolResult.text("A task needs a name.");

        TaskEntry task = new TaskEntry();
        task.setUserEmail(userEmail);
        task.setTaskName(taskName);
        task.setProject(text(args, "project"));
        task.setTeam(text(args, "team"));
        task.setDescription(text(args, "description"));
        task.setHoursToSpend(number(args, "hoursToSpend"));
        task.setStatus("In Progress");

        TaskEntry saved = taskRepo.save(task);
        String summary = "Created task \"" + taskName + "\""
                + (saved.getProject() != null ? " in " + saved.getProject() : "");
        return ToolResult.done(summary, new CopilotAction("create_task", summary, saved.getId()));
    }

    private ToolResult updateTaskStatus(JsonNode args, String userEmail) {
        if (!args.hasNonNull("taskId")) return ToolResult.text("Need a taskId to update.");
        Long taskId = args.get("taskId").asLong();
        String status = text(args, "status");
        if (status == null) return ToolResult.text("Need a status to set.");

        return taskRepo.findByIdAndUserEmail(taskId, userEmail)
                .map(task -> {
                    task.setStatus(status);
                    taskRepo.save(task);
                    String summary = "Marked \"" + task.getTaskName() + "\" as " + status;
                    return ToolResult.done(summary, new CopilotAction("update_task_status", summary, taskId));
                })
                .orElseGet(() -> ToolResult.text("No task #" + taskId + " found for this user."));
    }

    private ToolResult startTimer(JsonNode args, String userEmail) {
        String category = text(args, "category");
        if (category == null) return ToolResult.text("Need to know what they are working on.");

        StartTimerRequest request = new StartTimerRequest();
        request.setCategory(category);
        request.setProjectName(text(args, "projectName"));
        request.setDescription(text(args, "description"));
        request.setBillable(flag(args, "billable"));

        try {
            TimerDTO started = timerService.start(request, userEmail);
            String summary = "Started a timer on " + started.getCategory()
                    + (started.getProjectName() != null ? " for " + started.getProjectName() : "");
            return ToolResult.done(summary, new CopilotAction("start_timer", summary, started.getId()));
        } catch (ConflictException err) {
            return ToolResult.text("A timer is already running. Stop that one first, or ask the user which they want.");
        }
    }

    private ToolResult stopTimer(String userEmail) {
        try {
            ActivityEntry saved = timerService.stop(userEmail);
            long minutes = TimeMath.minutesBetween(saved.getStartTime(), saved.getEndTime());
            String summary = "Stopped the timer and logged " + TimeMath.describeDuration(minutes)
                    + " on " + saved.getCategory();
            return ToolResult.done(summary, new CopilotAction("stop_timer", summary, saved.getId()));
        } catch (ResourceNotFoundException err) {
            return ToolResult.text("There is no timer running right now.");
        }
    }

    private ToolResult timerStatus(String userEmail) {
        return timerService.current(userEmail)
                .map(t -> ToolResult.text("Running: " + t.getCategory()
                        + (t.getProjectName() != null ? " on " + t.getProjectName() : "")
                        + ", going for " + TimeMath.describeDuration(t.getElapsedSeconds() / 60)
                        + (t.isBillable() ? ", billable" : ", not billable")))
                .orElseGet(() -> ToolResult.text("No timer is running."));
    }

    private ToolResult weekSummary(JsonNode args, String userEmail) {
        LocalDate weekStart = reviewService.weekStartFor(userEmail, text(args, "weekStart"));
        WeekReview review = reviewService.review(userEmail, weekStart);

        StringBuilder sb = new StringBuilder("Week of " + review.weekStart() + " to " + review.weekEnd() + ":\n");
        sb.append("Tracked ").append(review.totalHours()).append("h across ")
          .append(review.entryCount()).append(" entries. Billable ")
          .append(review.billableHours()).append("h (").append(review.billablePercent()).append("%), worth ")
          .append(review.billableAmount()).append(".\n");

        for (String highlight : review.highlights()) {
            sb.append("- ").append(highlight).append("\n");
        }

        sb.append("Day by day: ");
        for (DayReview day : review.days()) {
            sb.append(day.dayName(), 0, 3).append(" ").append(day.hours()).append("h");
            if (!day.flags().isEmpty()) sb.append("(").append(String.join("/", day.flags())).append(")");
            sb.append("  ");
        }
        return ToolResult.text(sb.toString());
    }

    private ToolResult unbilledHours(JsonNode args, String userEmail) {
        LocalDate today = zones.today(userEmail);
        LocalDate from = parseDate(text(args, "from"), today.withDayOfMonth(1));
        LocalDate to = parseDate(text(args, "to"), today);

        UnbilledPreview preview = invoiceService.preview(userEmail, text(args, "client"), from, to);
        if (preview.groups().isEmpty()) {
            return ToolResult.text("Nothing unbilled between " + from + " and " + to + ".");
        }

        StringBuilder sb = new StringBuilder("Unbilled between " + from + " and " + to + ":\n");
        for (UnbilledGroup group : preview.groups()) {
            sb.append("- ").append(group.projectName()).append(": ").append(group.hours()).append("h");
            if (group.rate() != null) sb.append(" at ").append(group.rate()).append("/h = ").append(group.amount());
            else sb.append(" (no rate set)");
            sb.append("\n");
        }
        sb.append("Total ").append(preview.totalHours()).append("h, ").append(preview.totalAmount()).append(".");
        for (String warning : preview.warnings()) {
            sb.append("\nWarning: ").append(warning);
        }
        return ToolResult.text(sb.toString());
    }

    private ToolResult draftInvoice(JsonNode args, String userEmail) {
        GenerateRequest request = new GenerateRequest();
        request.setClientName(text(args, "client"));
        request.setFrom(text(args, "from"));
        request.setTo(text(args, "to"));
        request.setNotes(text(args, "notes"));

        if (request.getClientName() == null || request.getFrom() == null || request.getTo() == null) {
            return ToolResult.text("Need a client and a from/to date range to draft an invoice.");
        }

        try {
            ClientInvoice saved = invoiceService.generate(request, userEmail);
            String summary = "Drafted invoice " + saved.getNumber() + " for " + saved.getClientName()
                    + ": " + saved.getTotalHours() + "h, " + saved.getAmount() + ".";
            return ToolResult.done(summary, new CopilotAction("draft_invoice", summary, saved.getId()));
        } catch (ConflictException | IllegalArgumentException err) {
            return ToolResult.text("Could not draft that invoice: " + err.getMessage());
        }
    }

    private static LocalDate parseDate(String raw, LocalDate fallback) {
        if (raw == null) return fallback;
        try {
            return LocalDate.parse(raw);
        } catch (Exception err) {
            return fallback;
        }
    }

    private static Boolean flag(JsonNode args, String field) {
        return args != null && args.hasNonNull(field) ? args.get(field).asBoolean() : null;
    }

    private static String text(JsonNode args, String field) {
        if (args == null || !args.hasNonNull(field)) return null;
        String value = args.get(field).asText().trim();
        return value.isEmpty() ? null : value;
    }

    private static Double number(JsonNode args, String field) {
        return args != null && args.hasNonNull(field) ? args.get(field).asDouble() : null;
    }

    private static Map<String, Object> function(String name, String description, Map<String, Object> parameters) {
        return Map.of("type", "function", "function", Map.of(
                "name", name,
                "description", description,
                "parameters", parameters));
    }

    private static Map<String, Object> schema(Map<String, Object> properties, List<String> required) {
        Map<String, Object> schema = new LinkedHashMap<>();
        schema.put("type", "object");
        schema.put("properties", properties);
        schema.put("required", required);
        return schema;
    }

    private static Map<String, Object> prop(String type, String description) {
        return Map.of("type", type, "description", description);
    }
}
