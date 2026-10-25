package com.example.backend.invoice;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

import com.example.backend.expense.ExpenseDTOs.ExpenseView;

// wire shapes for the invoice endpoints, small enough to keep together rather than spread
// across six near-empty files
public final class InvoiceDTOs {

    private InvoiceDTOs() {
    }

    public record LineView(
            Long id,
            String description,
            String projectName,
            Double hours,
            Double rate,
            Double amount,
            String kind) {

        static LineView of(InvoiceLine line) {
            return new LineView(line.getId(), line.getDescription(), line.getProjectName(),
                    line.getHours(), line.getRate(), line.getAmount(), line.getKind());
        }
    }

    public record InvoiceView(
            Long id,
            String number,
            String clientName,
            String status,
            LocalDate periodStart,
            LocalDate periodEnd,
            LocalDate issueDate,
            LocalDate dueDate,
            Double totalHours,
            Double amount,
            String notes,
            String sentTo,
            LocalDateTime sentAt,
            LocalDateTime paidAt,
            List<LineView> lines) {

        public static InvoiceView of(ClientInvoice invoice) {
            return new InvoiceView(
                    invoice.getId(),
                    invoice.getNumber(),
                    invoice.getClientName(),
                    invoice.getStatus().wire(),
                    invoice.getPeriodStart(),
                    invoice.getPeriodEnd(),
                    invoice.getIssueDate(),
                    invoice.getDueDate(),
                    invoice.getTotalHours(),
                    invoice.getAmount(),
                    invoice.getNotes(),
                    invoice.getSentTo(),
                    invoice.getSentAt(),
                    invoice.getPaidAt(),
                    invoice.getLines().stream().map(LineView::of).toList());
        }
    }

    // a project's worth of unbilled hours, ready to become one invoice line
    public record UnbilledGroup(
            String projectName,
            Double hours,
            Double rate,
            Double amount,
            int entryCount,
            List<Long> entryIds,
            boolean missingRate) {
    }

    public record UnbilledPreview(
            String clientName,
            LocalDate from,
            LocalDate to,
            Double totalHours,
            Double totalAmount,
            List<UnbilledGroup> groups,
            List<ExpenseView> expenses,
            Double expensesTotal,
            List<String> warnings) {
    }

    public record SendRequest(String email, String message) {
    }

    public static class GenerateRequest {
        private String clientName;
        private String from;
        private String to;
        private String notes;
        private Integer dueInDays;
        private List<Long> entryIds;

        public String getClientName() {
            return clientName;
        }

        public void setClientName(String clientName) {
            this.clientName = clientName;
        }

        public String getFrom() {
            return from;
        }

        public void setFrom(String from) {
            this.from = from;
        }

        public String getTo() {
            return to;
        }

        public void setTo(String to) {
            this.to = to;
        }

        public String getNotes() {
            return notes;
        }

        public void setNotes(String notes) {
            this.notes = notes;
        }

        public Integer getDueInDays() {
            return dueInDays;
        }

        public void setDueInDays(Integer dueInDays) {
            this.dueInDays = dueInDays;
        }

        public List<Long> getEntryIds() {
            return entryIds;
        }

        public void setEntryIds(List<Long> entryIds) {
            this.entryIds = entryIds;
        }
    }

    public static class StatusRequest {
        private String status;

        public String getStatus() {
            return status;
        }

        public void setStatus(String status) {
            this.status = status;
        }
    }
}
