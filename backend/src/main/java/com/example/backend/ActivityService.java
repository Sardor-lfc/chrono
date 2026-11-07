package com.example.backend;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Objects;

import org.springframework.stereotype.Service;

import com.example.backend.billing.BudgetMonitor;
import com.example.backend.billing.RateResolver;
import com.example.backend.exception.BadRequestException;
import com.example.backend.exception.ConflictException;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.time.UserZone;

// controllers, the timer and the copilot all save through here, so rate resolution,
// instant syncing and the budget recalc can't be missed by one of them
@Service
public class ActivityService {

    private final ActivityEntryRepository repo;
    private final RateResolver rates;
    private final BudgetMonitor budgets;
    private final UserZone zones;

    public ActivityService(ActivityEntryRepository repo,
                           RateResolver rates,
                           BudgetMonitor budgets,
                           UserZone zones) {
        this.repo = repo;
        this.rates = rates;
        this.budgets = budgets;
        this.zones = zones;
    }

    public ActivityEntry create(ActivityEntry entry, String userEmail) {
        entry.setId(null);
        entry.setUserEmail(userEmail);
        if (entry.getEntryDate() == null) {
            entry.setEntryDate(zones.today(userEmail));
        }

        LocalDateTime now = LocalDateTime.now();
        entry.setCreatedAt(now);
        entry.setUpdatedAt(now);

        return saveEnriched(entry, userEmail);
    }

    public ActivityEntry update(Long id, ActivityEntry incoming, String userEmail) {
        ActivityEntry existing = repo.findByIdAndUserEmail(id, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Activity", "id", id));

        if (existing.getInvoiceId() != null) {
            throw new ConflictException(
                    "This entry is already on an invoice. Void the invoice before editing it.");
        }

        incoming.setId(id);
        incoming.setUserEmail(userEmail);
        incoming.setCreatedAt(existing.getCreatedAt());
        incoming.setUpdatedAt(LocalDateTime.now());
        if (incoming.getEntryDate() == null) {
            incoming.setEntryDate(existing.getEntryDate());
        }

        return saveEnriched(incoming, userEmail);
    }

    public void delete(Long id, String userEmail) {
        ActivityEntry existing = repo.findByIdAndUserEmail(id, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Activity", "id", id));

        if (existing.getInvoiceId() != null) {
            throw new ConflictException(
                    "This entry is already on an invoice. Void the invoice before deleting it.");
        }

        String project = existing.getProjectName();
        repo.deleteById(id);
        budgets.recalculate(userEmail, project);
    }

    public List<ActivityEntry> between(String userEmail, LocalDate from, LocalDate to) {
        return repo.findByUserEmailAndEntryDateBetweenOrderByEntryDateAsc(userEmail, from, to);
    }

    public List<ActivityEntry> list(String userEmail, String category) {
        if (category != null && !category.isEmpty() && !category.equals("all")) {
            return repo.findByUserEmailAndCategory(userEmail, category);
        }
        return repo.findByUserEmailOrderByCreatedAtDesc(userEmail);
    }

    public List<String> categories(String userEmail) {
        return repo.findDistinctCategoriesByUserEmail(userEmail);
    }

    public int copyDays(String userEmail, LocalDate from, LocalDate to, LocalDate target) {
        if (to.isBefore(from) || ChronoUnit.DAYS.between(from, to) > 31) {
            throw new BadRequestException("Pick a range of up to 31 days, with 'to' on or after 'from'");
        }
        long shift = ChronoUnit.DAYS.between(from, target);
        if (shift == 0) return 0;

        List<ActivityEntry> existing = between(userEmail, target, target.plusDays(ChronoUnit.DAYS.between(from, to)));
        int copied = 0;

        for (ActivityEntry src : between(userEmail, from, to)) {
            LocalDate day = src.getEntryDate().plusDays(shift);
            boolean already = existing.stream().anyMatch(e -> day.equals(e.getEntryDate())
                    && Objects.equals(e.getCategory(), src.getCategory())
                    && Objects.equals(e.getStartTime(), src.getStartTime())
                    && Objects.equals(e.getEndTime(), src.getEndTime()));
            if (already) continue;

            ActivityEntry copy = new ActivityEntry(src.getStartTime(), src.getEndTime(), src.getCategory());
            copy.setEntryDate(day);
            copy.setProjectName(src.getProjectName());
            copy.setClientName(src.getClientName());
            copy.setDescription(src.getDescription());
            copy.setBillable(src.isBillable());
            create(copy, userEmail);
            copied++;
        }
        return copied;
    }

    private ActivityEntry saveEnriched(ActivityEntry entry, String userEmail) {
        RateResolver.Resolved resolved = rates.resolve(userEmail, entry.getProjectName(), entry.getClientName());

        if (entry.getClientName() == null || entry.getClientName().isBlank()) {
            entry.setClientName(resolved.clientName());
        }
        // only stamp a rate when the entry is actually billable, and never overwrite one
        // that was already snapshotted
        if (entry.isBillable() && entry.getRateSnapshot() == null) {
            entry.setRateSnapshot(resolved.rate());
        }
        if (!entry.isBillable()) {
            entry.setRateSnapshot(null);
        }

        entry.syncInstants(zones.of(userEmail));

        ActivityEntry saved = repo.save(entry);
        budgets.recalculate(userEmail, saved.getProjectName());
        return saved;
    }
}
