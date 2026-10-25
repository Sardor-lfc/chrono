package com.example.backend.expense;

import java.time.LocalDate;

public final class ExpenseDTOs {

    private ExpenseDTOs() {
    }

    public record ExpenseRequest(
            String clientName,
            String projectName,
            String description,
            String category,
            Double amount,
            String expenseDate,
            Boolean billable) {
    }

    public record ExpenseView(
            Long id,
            String clientName,
            String projectName,
            String description,
            String category,
            Double amount,
            LocalDate expenseDate,
            boolean billable,
            Long receiptAttachmentId,
            Long invoiceId) {

        public static ExpenseView of(Expense expense) {
            return new ExpenseView(
                    expense.getId(),
                    expense.getClientName(),
                    expense.getProjectName(),
                    expense.getDescription(),
                    expense.getCategory(),
                    expense.getAmount(),
                    expense.getExpenseDate(),
                    expense.isBillable(),
                    expense.getReceiptAttachmentId(),
                    expense.getInvoiceId());
        }
    }
}
