package com.example.backend.invoice;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.backend.ActivityEntry;
import com.example.backend.ActivityEntryRepository;
import com.example.backend.billing.RateResolver;
import com.example.backend.exception.BadRequestException;
import com.example.backend.exception.ConflictException;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.expense.Expense;
import com.example.backend.expense.ExpenseDTOs.ExpenseView;
import com.example.backend.expense.ExpenseRepository;
import com.example.backend.invoice.InvoiceDTOs.GenerateRequest;
import com.example.backend.invoice.InvoiceDTOs.SendRequest;
import com.example.backend.invoice.InvoiceDTOs.UnbilledGroup;
import com.example.backend.invoice.InvoiceDTOs.UnbilledPreview;
import com.example.backend.notification.NotificationMailer;
import com.example.backend.notification.NotificationService;
import com.example.backend.notification.NotificationType;
import com.example.backend.share.ClientShareLink;
import com.example.backend.share.ShareLinkService;
import com.example.backend.time.TimeMath;
import com.example.backend.time.UserZone;

@Service
public class InvoiceService {

    private static final Logger log = LoggerFactory.getLogger(InvoiceService.class);
    private static final int DEFAULT_DUE_DAYS = 14;
    private static final String NO_PROJECT = "Unassigned";

    private final ClientInvoiceRepository invoices;
    private final ActivityEntryRepository activities;
    private final RateResolver rates;
    private final NotificationService notifications;
    private final UserZone zones;
    private final ExpenseRepository expenses;
    private final ShareLinkService shareLinks;
    private final NotificationMailer mailer;

    public InvoiceService(ClientInvoiceRepository invoices,
                          ActivityEntryRepository activities,
                          RateResolver rates,
                          NotificationService notifications,
                          UserZone zones,
                          ExpenseRepository expenses,
                          ShareLinkService shareLinks,
                          NotificationMailer mailer) {
        this.invoices = invoices;
        this.activities = activities;
        this.rates = rates;
        this.notifications = notifications;
        this.zones = zones;
        this.expenses = expenses;
        this.shareLinks = shareLinks;
        this.mailer = mailer;
    }

    public List<ClientInvoice> list(String userEmail, String status) {
        if (status == null || status.isBlank() || "all".equalsIgnoreCase(status)) {
            return invoices.findByUserEmailOrderByIssueDateDesc(userEmail);
        }
        return invoices.findByUserEmailAndStatusOrderByIssueDateDesc(userEmail, InvoiceStatus.fromWire(status));
    }

    public ClientInvoice get(Long id, String userEmail) {
        return invoices.findByIdAndUserEmail(id, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Invoice", "id", id));
    }

    // grouped by project because that's how a client reads an invoice, and it's one line per group
    public UnbilledPreview preview(String userEmail, String clientName, LocalDate from, LocalDate to) {
        List<ActivityEntry> entries = activities.findUnbilled(userEmail, blankToNull(clientName), from, to);

        Map<String, List<ActivityEntry>> byProject = new LinkedHashMap<>();
        for (ActivityEntry entry : entries) {
            String project = entry.getProjectName() == null || entry.getProjectName().isBlank()
                    ? NO_PROJECT
                    : entry.getProjectName();
            byProject.computeIfAbsent(project, k -> new ArrayList<>()).add(entry);
        }

        List<UnbilledGroup> groups = new ArrayList<>();
        List<String> warnings = new ArrayList<>();
        double totalHours = 0;
        double totalAmount = 0;

        for (Map.Entry<String, List<ActivityEntry>> group : byProject.entrySet()) {
            List<ActivityEntry> rows = group.getValue();

            double hours = rows.stream().mapToDouble(ActivityEntry::durationHours).sum();
            Double rate = effectiveRate(userEmail, group.getKey(), clientName, rows);
            boolean missingRate = rate == null || rate <= 0;
            double amount = missingRate ? 0 : hours * rate;

            groups.add(new UnbilledGroup(
                    group.getKey(),
                    TimeMath.roundHours(hours),
                    rate,
                    round(amount),
                    rows.size(),
                    rows.stream().map(ActivityEntry::getId).toList(),
                    missingRate));

            totalHours += hours;
            totalAmount += amount;

            if (missingRate) {
                warnings.add("No hourly rate found for " + group.getKey() + ", those hours would bill at zero.");
            }
        }

        groups.sort(Comparator.comparing(UnbilledGroup::projectName));

        List<Expense> unbilledExpenses = expenses.findUnbilled(userEmail, blankToNull(clientName), from, to);
        double expensesTotal = unbilledExpenses.stream().mapToDouble(Expense::getAmount).sum();

        return new UnbilledPreview(
                clientName,
                from,
                to,
                TimeMath.roundHours(totalHours),
                round(totalAmount + expensesTotal),
                groups,
                unbilledExpenses.stream().map(ExpenseView::of).toList(),
                round(expensesTotal),
                warnings);
    }

    @Transactional
    public ClientInvoice generate(GenerateRequest request, String userEmail) {
        if (request.getClientName() == null || request.getClientName().isBlank()) {
            throw new IllegalArgumentException("clientName is required");
        }

        LocalDate from = LocalDate.parse(request.getFrom());
        LocalDate to = LocalDate.parse(request.getTo());
        if (to.isBefore(from)) {
            throw new IllegalArgumentException("The period ends before it starts");
        }

        List<ActivityEntry> entries = activities.findUnbilled(userEmail, request.getClientName(), from, to);
        if (request.getEntryIds() != null && !request.getEntryIds().isEmpty()) {
            entries = entries.stream()
                    .filter(e -> request.getEntryIds().contains(e.getId()))
                    .toList();
        }
        List<Expense> billableExpenses = expenses.findUnbilled(userEmail, request.getClientName(), from, to);
        if (entries.isEmpty() && billableExpenses.isEmpty()) {
            throw new ConflictException("There are no unbilled hours or expenses for " + request.getClientName() + " in that period.");
        }

        LocalDate today = zones.today(userEmail);
        int dueDays = request.getDueInDays() == null ? DEFAULT_DUE_DAYS : request.getDueInDays();

        ClientInvoice invoice = new ClientInvoice();
        invoice.setUserEmail(userEmail);
        invoice.setNumber(nextNumber(userEmail, today));
        invoice.setClientName(request.getClientName().trim());
        invoice.setPeriodStart(from);
        invoice.setPeriodEnd(to);
        invoice.setIssueDate(today);
        invoice.setDueDate(today.plusDays(dueDays));
        invoice.setNotes(request.getNotes());
        invoice.setStatus(InvoiceStatus.DRAFT);

        Map<String, List<ActivityEntry>> byProject = new LinkedHashMap<>();
        for (ActivityEntry entry : entries) {
            String project = entry.getProjectName() == null || entry.getProjectName().isBlank()
                    ? NO_PROJECT
                    : entry.getProjectName();
            byProject.computeIfAbsent(project, k -> new ArrayList<>()).add(entry);
        }

        for (Map.Entry<String, List<ActivityEntry>> group : byProject.entrySet()) {
            List<ActivityEntry> rows = group.getValue();
            double hours = TimeMath.roundHours(rows.stream().mapToDouble(ActivityEntry::durationHours).sum());
            Double rate = effectiveRate(userEmail, group.getKey(), request.getClientName(), rows);

            invoice.addLine(new InvoiceLine(
                    describeLine(group.getKey(), rows),
                    group.getKey(),
                    hours,
                    rate == null ? 0.0 : rate));
        }

        for (Expense expense : billableExpenses) {
            invoice.addLine(InvoiceLine.expense("Expense - " + expense.getDescription(), expense.getProjectName(), expense.getAmount()));
        }

        invoice.recalculate();
        ClientInvoice saved = invoices.save(invoice);

        billableExpenses.forEach(e -> e.setInvoiceId(saved.getId()));
        expenses.saveAll(billableExpenses);

        // stamping the id is what stops the same hour going out on a second invoice
        for (ActivityEntry entry : entries) {
            entry.setInvoiceId(saved.getId());
            if (entry.getRateSnapshot() == null) {
                entry.setRateSnapshot(effectiveRate(userEmail, entry.getProjectName(), request.getClientName(), List.of(entry)));
            }
        }
        activities.saveAll(entries);

        notifications.notifySystem(userEmail, NotificationType.INVOICE,
                "Invoice " + saved.getNumber() + " created",
                saved.getTotalHours() + "h for " + saved.getClientName() + ", " + saved.getAmount() + " total.",
                "invoice", saved.getId());

        log.info("Invoice {} generated for {} covering {} entries and {} expenses",
                saved.getNumber(), userEmail, entries.size(), billableExpenses.size());
        return saved;
    }

    @Transactional
    public ClientInvoice send(Long id, SendRequest request, String userEmail) {
        ClientInvoice invoice = get(id, userEmail);
        if (invoice.getStatus() == InvoiceStatus.VOID || invoice.getStatus() == InvoiceStatus.PAID) {
            throw new ConflictException("Only draft or sent invoices can be emailed.");
        }

        String email = request.email() == null ? "" : request.email().trim();
        if (!email.matches("[^@\\s]+@[^@\\s]+\\.[^@\\s]+")) {
            throw new BadRequestException("email", "That email address doesn't look right");
        }
        if (!mailer.isAvailable()) {
            throw new ConflictException("Email is not set up on this server yet. Set MAIL_HOST and try again.");
        }

        ClientShareLink link = shareLinks.linkFor(userEmail, invoice.getClientName());
        String url = shareLinks.urlFor(link) + "?invoice=" + invoice.getId();

        StringBuilder body = new StringBuilder();
        body.append("Hi,\n\n");
        body.append("You have a new invoice ").append(invoice.getNumber())
                .append(" for ").append(String.format("%.2f", invoice.getAmount()));
        if (invoice.getDueDate() != null) {
            body.append(", due on ").append(invoice.getDueDate());
        }
        body.append(".\n\n");
        if (request.message() != null && !request.message().isBlank()) {
            body.append(request.message().trim()).append("\n\n");
        }
        body.append("You can view the invoice, download a PDF and pay online here:\n").append(url).append("\n\n");
        body.append("Thanks,\n").append(userEmail);

        mailer.send(email, "Invoice " + invoice.getNumber() + " for " + invoice.getClientName(), body.toString());

        invoice.setSentTo(email);
        invoice.setSentAt(LocalDateTime.now());
        invoice.setStatus(InvoiceStatus.SENT);
        return invoices.save(invoice);
    }

    @Transactional
    public void markPaidFromStripe(Long id, String sessionId) {
        ClientInvoice invoice = invoices.findById(id).orElse(null);
        if (invoice == null || invoice.getStatus() == InvoiceStatus.PAID) return;
        if (sessionId == null || !sessionId.equals(invoice.getStripeSessionId())) {
            log.warn("Stripe session {} does not match invoice {}", sessionId, id);
            return;
        }

        invoice.setStatus(InvoiceStatus.PAID);
        invoice.setPaidAt(LocalDateTime.now());
        invoices.save(invoice);

        notifications.notifySystem(invoice.getUserEmail(), NotificationType.INVOICE,
                "Invoice " + invoice.getNumber() + " paid",
                invoice.getClientName() + " paid " + invoice.getAmount() + " online.",
                "invoice", invoice.getId());
    }

    @Transactional
    public ClientInvoice updateStatus(Long id, String status, String userEmail) {
        ClientInvoice invoice = get(id, userEmail);
        InvoiceStatus next = InvoiceStatus.fromWire(status);

        if (invoice.getStatus() == InvoiceStatus.VOID) {
            throw new ConflictException("A voided invoice cannot change status.");
        }
        if (next == InvoiceStatus.VOID) {
            return voidInvoice(id, userEmail);
        }

        invoice.setStatus(next);
        return invoices.save(invoice);
    }

    // voiding hands the hours back so they're unbilled again. deleting outright would strand
    // them, still carrying an invoice id that no longer exists
    @Transactional
    public ClientInvoice voidInvoice(Long id, String userEmail) {
        ClientInvoice invoice = get(id, userEmail);
        if (invoice.getStatus() == InvoiceStatus.PAID) {
            throw new ConflictException("This invoice is marked paid. Mark it unpaid before voiding it.");
        }

        List<ActivityEntry> attached = activities.findByInvoiceId(invoice.getId());
        attached.forEach(e -> e.setInvoiceId(null));
        activities.saveAll(attached);
        releaseExpenses(invoice.getId());

        invoice.setStatus(InvoiceStatus.VOID);
        ClientInvoice saved = invoices.save(invoice);

        log.info("Invoice {} voided, released {} entries back to unbilled", saved.getNumber(), attached.size());
        return saved;
    }

    @Transactional
    public void delete(Long id, String userEmail) {
        ClientInvoice invoice = get(id, userEmail);
        if (invoice.getStatus() != InvoiceStatus.DRAFT && invoice.getStatus() != InvoiceStatus.VOID) {
            throw new ConflictException("Only draft or voided invoices can be deleted.");
        }

        List<ActivityEntry> attached = activities.findByInvoiceId(invoice.getId());
        attached.forEach(e -> e.setInvoiceId(null));
        activities.saveAll(attached);
        releaseExpenses(invoice.getId());

        invoices.delete(invoice);
    }

    private void releaseExpenses(Long invoiceId) {
        List<Expense> attached = expenses.findByInvoiceId(invoiceId);
        attached.forEach(e -> e.setInvoiceId(null));
        expenses.saveAll(attached);
    }

    private Double effectiveRate(String userEmail, String projectName, String clientName, List<ActivityEntry> rows) {
        // a rate already snapshotted on an entry wins, that is the whole point of keeping it
        for (ActivityEntry entry : rows) {
            if (entry.getRateSnapshot() != null && entry.getRateSnapshot() > 0) {
                return entry.getRateSnapshot();
            }
        }

        String project = NO_PROJECT.equals(projectName) ? null : projectName;
        return rates.resolve(userEmail, project, clientName).rate();
    }

    private String describeLine(String projectName, List<ActivityEntry> rows) {
        long categories = rows.stream()
                .map(ActivityEntry::getCategory)
                .filter(c -> c != null && !c.isBlank())
                .distinct()
                .count();

        if (categories == 1) {
            return projectName + " - " + rows.get(0).getCategory();
        }
        return projectName + " - " + rows.size() + " tracked entries";
    }

    private String nextNumber(String userEmail, LocalDate today) {
        String prefix = "INV-" + today.getYear() + "-";
        long taken = invoices.countWithPrefix(userEmail, prefix);
        return prefix + String.format("%03d", taken + 1);
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value;
    }

    private double round(double value) {
        return Math.round(value * 100.0) / 100.0;
    }
}
