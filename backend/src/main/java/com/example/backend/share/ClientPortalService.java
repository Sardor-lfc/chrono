package com.example.backend.share;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.backend.ProjectEntry;
import com.example.backend.ProjectEntryRepository;
import com.example.backend.Timesheet;
import com.example.backend.TimesheetComment;
import com.example.backend.TimesheetCommentRepository;
import com.example.backend.TimesheetEntryDTO;
import com.example.backend.TimesheetRepository;
import com.example.backend.exception.BadRequestException;
import com.example.backend.exception.ConflictException;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.invoice.ClientInvoice;
import com.example.backend.invoice.ClientInvoiceRepository;
import com.example.backend.invoice.InvoiceDTOs.InvoiceView;
import com.example.backend.invoice.InvoiceStatus;
import com.example.backend.milestone.MilestoneRepository;
import com.example.backend.notification.NotificationService;
import com.example.backend.notification.NotificationType;
import com.example.backend.payment.StripeClient;
import com.example.backend.payment.StripeClient.CheckoutSession;

@Service
public class ClientPortalService {

    private final ShareLinkService shareLinks;
    private final ProjectEntryRepository projects;
    private final TimesheetRepository timesheets;
    private final TimesheetCommentRepository comments;
    private final MilestoneRepository milestones;
    private final ClientInvoiceRepository invoices;
    private final NotificationService notifications;
    private final StripeClient stripe;

    public record PortalComment(String authorName, String content, LocalDateTime createdAt) {
    }

    public record PortalTimesheet(Long id, String week, String projectName, Double totalHours, String status,
                                  List<TimesheetEntryDTO> breakdown, List<PortalComment> comments) {
    }

    public record PortalMilestone(Long id, String projectName, String title, String status,
                                  LocalDate dueDate, LocalDate completedDate, boolean overdue) {
    }

    public record PortalView(String clientName, String from, boolean paymentsEnabled, List<InvoiceView> invoices,
                             List<PortalTimesheet> timesheets, List<PortalMilestone> milestones) {
    }

    public ClientPortalService(ShareLinkService shareLinks,
                               ProjectEntryRepository projects,
                               TimesheetRepository timesheets,
                               TimesheetCommentRepository comments,
                               MilestoneRepository milestones,
                               ClientInvoiceRepository invoices,
                               NotificationService notifications,
                               StripeClient stripe) {
        this.shareLinks = shareLinks;
        this.projects = projects;
        this.timesheets = timesheets;
        this.comments = comments;
        this.milestones = milestones;
        this.invoices = invoices;
        this.notifications = notifications;
        this.stripe = stripe;
    }

    @Transactional
    public PortalView view(String token) {
        ClientShareLink link = shareLinks.resolve(token);
        List<ProjectEntry> clientProjects = clientProjects(link);
        Set<Long> projectIds = clientProjects.stream().map(ProjectEntry::getId).collect(Collectors.toSet());

        List<PortalTimesheet> sheets = timesheets.findBySubmittedBy(link.getUserEmail()).stream()
                .filter(ts -> projectIds.contains(ts.getProjectId()))
                .map(this::toPortalTimesheet)
                .toList();

        List<PortalMilestone> goals = projectIds.isEmpty() ? List.of() : milestones.findByProjectIdIn(List.copyOf(projectIds)).stream()
                .map(m -> new PortalMilestone(m.getId(), projectName(clientProjects, m.getProjectId()), m.getTitle(),
                        m.getStatus().name().toLowerCase(), m.getDueDate(), m.getCompletedDate(), m.isOverdue()))
                .toList();

        List<InvoiceView> bills = clientInvoices(link).stream().map(InvoiceView::of).toList();

        return new PortalView(link.getClientName(), link.getUserEmail(), stripe.isConfigured(), bills, sheets, goals);
    }

    @Transactional
    public PortalTimesheet decide(String token, Long timesheetId, boolean approve, String name, String note) {
        ClientShareLink link = shareLinks.resolve(token);
        Timesheet sheet = timesheetInScope(link, timesheetId);

        try {
            if (approve) sheet.approve();
            else sheet.reject();
        } catch (IllegalStateException err) {
            throw new ConflictException("This timesheet was already " + sheet.getStatus().wire() + ".");
        }
        timesheets.save(sheet);

        if (note != null && !note.isBlank()) {
            addComment(sheet, name, note);
        }

        String verb = approve ? "approved" : "rejected";
        notifications.notifySystem(link.getUserEmail(), NotificationType.TIMESHEET_UPDATE,
                link.getClientName() + " " + verb + " a timesheet",
                sheet.getProjectName() + ", week " + sheet.getWeek() + " was " + verb + " from the client portal.",
                "timesheet", sheet.getId());

        return toPortalTimesheet(sheet);
    }

    @Transactional
    public PortalTimesheet comment(String token, Long timesheetId, String name, String content) {
        if (content == null || content.isBlank()) {
            throw new BadRequestException("content", "Comment can't be empty");
        }
        ClientShareLink link = shareLinks.resolve(token);
        Timesheet sheet = timesheetInScope(link, timesheetId);

        TimesheetComment saved = addComment(sheet, name, content);
        notifications.createCommentNotifications(saved, link.getUserEmail());
        return toPortalTimesheet(sheet);
    }

    @Transactional
    public String startPayment(String token, Long invoiceId) {
        ClientShareLink link = shareLinks.resolve(token);
        ClientInvoice invoice = clientInvoices(link).stream()
                .filter(i -> i.getId().equals(invoiceId))
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Invoice", "id", invoiceId));

        if (invoice.getStatus() != InvoiceStatus.SENT) {
            throw new ConflictException("This invoice can't be paid right now.");
        }
        if (!stripe.isConfigured()) {
            throw new ConflictException("Online payment is not turned on for this account.");
        }

        String base = shareLinks.urlFor(link);
        CheckoutSession session = stripe.createCheckout(invoice.getId(), "Invoice " + invoice.getNumber(),
                invoice.getAmount(), base + "?paid=" + invoice.getId(), base + "?invoice=" + invoice.getId());

        invoice.setStripeSessionId(session.id());
        invoices.save(invoice);
        return session.url();
    }

    private List<ProjectEntry> clientProjects(ClientShareLink link) {
        return projects.findByUserEmailWithFilters(link.getUserEmail(), null, link.getClientName());
    }

    private List<ClientInvoice> clientInvoices(ClientShareLink link) {
        return invoices.findByUserEmailOrderByIssueDateDesc(link.getUserEmail()).stream()
                .filter(i -> i.getClientName().equalsIgnoreCase(link.getClientName()))
                .filter(i -> i.getStatus() == InvoiceStatus.SENT || i.getStatus() == InvoiceStatus.PAID)
                .toList();
    }

    private Timesheet timesheetInScope(ClientShareLink link, Long timesheetId) {
        Set<Long> projectIds = clientProjects(link).stream().map(ProjectEntry::getId).collect(Collectors.toSet());
        return timesheets.findByIdAndSubmittedBy(timesheetId, link.getUserEmail())
                .filter(ts -> projectIds.contains(ts.getProjectId()))
                .orElseThrow(() -> new ResourceNotFoundException("Timesheet", "id", timesheetId));
    }

    private TimesheetComment addComment(Timesheet sheet, String name, String content) {
        String author = name == null || name.isBlank() ? "Client" : name.trim();
        TimesheetComment comment = new TimesheetComment();
        comment.setTimesheet(sheet);
        comment.setContent(content.trim());
        comment.setAuthorName(author.length() > 100 ? author.substring(0, 100) : author);
        comment.setAuthorRole("Client");
        return comments.save(comment);
    }

    private PortalTimesheet toPortalTimesheet(Timesheet sheet) {
        List<PortalComment> thread = comments.findByTimesheetIdOrderByCreatedAtAsc(sheet.getId()).stream()
                .map(c -> new PortalComment(c.getAuthorName(), c.getContent(), c.getCreatedAt()))
                .toList();

        return new PortalTimesheet(sheet.getId(), sheet.getWeek(), sheet.getProjectName(), sheet.getTotalHours(),
                sheet.getStatus().wire(), sheet.getEntries().stream().map(TimesheetEntryDTO::fromEntity).toList(), thread);
    }

    private String projectName(List<ProjectEntry> list, Long projectId) {
        return list.stream()
                .filter(p -> p.getId().equals(projectId))
                .map(ProjectEntry::getName)
                .findFirst()
                .orElse("");
    }
}
