package com.example.backend.expense;

import java.util.List;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.example.backend.expense.ExpenseDTOs.ExpenseRequest;
import com.example.backend.expense.ExpenseDTOs.ExpenseView;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    private final ExpenseService service;

    public ExpenseController(ExpenseService service) {
        this.service = service;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping
    public ResponseEntity<List<ExpenseView>> list() {
        return ResponseEntity.ok(service.list(getCurrentUserEmail()).stream().map(ExpenseView::of).toList());
    }

    @PostMapping
    public ResponseEntity<ExpenseView> create(@RequestBody ExpenseRequest request) {
        return ResponseEntity.ok(ExpenseView.of(service.create(request, getCurrentUserEmail())));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ExpenseView> update(@PathVariable Long id, @RequestBody ExpenseRequest request) {
        return ResponseEntity.ok(ExpenseView.of(service.update(id, request, getCurrentUserEmail())));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id, getCurrentUserEmail());
        return ResponseEntity.noContent().build();
    }

    @PostMapping(value = "/{id}/receipt", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ExpenseView> uploadReceipt(@PathVariable Long id, @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(ExpenseView.of(service.attachReceipt(id, file, getCurrentUserEmail())));
    }
}
