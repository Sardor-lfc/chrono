package com.example.backend.expense;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.example.backend.attachment.AttachmentDTO;
import com.example.backend.attachment.AttachmentService;
import com.example.backend.exception.BadRequestException;
import com.example.backend.exception.ConflictException;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.expense.ExpenseDTOs.ExpenseRequest;

@Service
public class ExpenseService {

    private final ExpenseRepository expenses;
    private final AttachmentService attachments;

    public ExpenseService(ExpenseRepository expenses, AttachmentService attachments) {
        this.expenses = expenses;
        this.attachments = attachments;
    }

    public List<Expense> list(String userEmail) {
        return expenses.findByUserEmailOrderByExpenseDateDesc(userEmail);
    }

    public Expense get(Long id, String userEmail) {
        return expenses.findByIdAndUserEmail(id, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Expense", "id", id));
    }

    public Expense create(ExpenseRequest request, String userEmail) {
        Expense expense = new Expense();
        expense.setUserEmail(userEmail);
        apply(expense, request);
        return expenses.save(expense);
    }

    public Expense update(Long id, ExpenseRequest request, String userEmail) {
        Expense expense = editable(id, userEmail);
        apply(expense, request);
        return expenses.save(expense);
    }

    @Transactional
    public void delete(Long id, String userEmail) {
        Expense expense = editable(id, userEmail);
        if (expense.getReceiptAttachmentId() != null) {
            attachments.deleteAttachment(expense.getReceiptAttachmentId(), userEmail);
        }
        expenses.delete(expense);
    }

    @Transactional
    public Expense attachReceipt(Long id, MultipartFile file, String userEmail) {
        Expense expense = get(id, userEmail);
        AttachmentDTO uploaded = attachments.uploadFile(file, null, null, userEmail);

        if (expense.getReceiptAttachmentId() != null) {
            attachments.deleteAttachment(expense.getReceiptAttachmentId(), userEmail);
        }
        expense.setReceiptAttachmentId(uploaded.getId());
        return expenses.save(expense);
    }

    private Expense editable(Long id, String userEmail) {
        Expense expense = get(id, userEmail);
        if (expense.getInvoiceId() != null) {
            throw new ConflictException("This expense is already on an invoice. Void the invoice first.");
        }
        return expense;
    }

    private void apply(Expense expense, ExpenseRequest request) {
        if (request.description() == null || request.description().isBlank()) {
            throw new BadRequestException("description", "Description is required");
        }
        if (request.amount() == null || request.amount() <= 0) {
            throw new BadRequestException("amount", "Amount must be more than zero");
        }

        expense.setDescription(request.description().trim());
        expense.setAmount(Math.round(request.amount() * 100.0) / 100.0);
        expense.setClientName(blankToNull(request.clientName()));
        expense.setProjectName(blankToNull(request.projectName()));
        expense.setCategory(blankToNull(request.category()));
        expense.setExpenseDate(request.expenseDate() == null ? LocalDate.now() : LocalDate.parse(request.expenseDate()));
        expense.setBillable(request.billable() == null || request.billable());
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
