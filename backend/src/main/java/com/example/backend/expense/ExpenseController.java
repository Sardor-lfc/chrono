package com.example.backend.expense;

import java.util.List;

import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.example.backend.expense.ExpenseDTOs.ExpenseRequest;
import com.example.backend.expense.ExpenseDTOs.ExpenseView;
import com.example.demo.config.CurrentUser;

@RestController
@RequestMapping("/api/expenses")
public class ExpenseController {

    private final ExpenseService service;
    private final CurrentUser currentUser;

    public ExpenseController(ExpenseService service, CurrentUser currentUser) {
        this.service = service;
        this.currentUser = currentUser;
    }

    @GetMapping
    public ResponseEntity<List<ExpenseView>> list() {
        return ResponseEntity.ok(service.list(currentUser.email()).stream().map(ExpenseView::of).toList());
    }

    @PostMapping
    public ResponseEntity<ExpenseView> create(@RequestBody ExpenseRequest request) {
        return ResponseEntity.ok(ExpenseView.of(service.create(request, currentUser.email())));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ExpenseView> update(@PathVariable Long id, @RequestBody ExpenseRequest request) {
        return ResponseEntity.ok(ExpenseView.of(service.update(id, request, currentUser.email())));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id, currentUser.email());
        return ResponseEntity.noContent().build();
    }

    @PostMapping(value = "/{id}/receipt", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<ExpenseView> uploadReceipt(@PathVariable Long id, @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(ExpenseView.of(service.attachReceipt(id, file, currentUser.email())));
    }
}
