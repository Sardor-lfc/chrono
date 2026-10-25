package com.example.backend.invoice;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import com.example.backend.invoice.InvoiceDTOs.GenerateRequest;
import com.example.backend.invoice.InvoiceDTOs.InvoiceView;
import com.example.backend.invoice.InvoiceDTOs.SendRequest;
import com.example.backend.invoice.InvoiceDTOs.StatusRequest;
import com.example.backend.invoice.InvoiceDTOs.UnbilledPreview;
import com.example.backend.time.UserZone;

@RestController
@RequestMapping("/api/invoices")
public class InvoiceController {

    private final InvoiceService service;
    private final UserZone zones;

    public InvoiceController(InvoiceService service, UserZone zones) {
        this.service = service;
        this.zones = zones;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping
    public ResponseEntity<List<InvoiceView>> list(@RequestParam(required = false) String status) {
        List<InvoiceView> views = service.list(getCurrentUserEmail(), status).stream()
                .map(InvoiceView::of)
                .toList();
        return ResponseEntity.ok(views);
    }

    @GetMapping("/{id}")
    public ResponseEntity<InvoiceView> get(@PathVariable Long id) {
        return ResponseEntity.ok(InvoiceView.of(service.get(id, getCurrentUserEmail())));
    }

    @GetMapping("/unbilled")
    public ResponseEntity<UnbilledPreview> unbilled(
            @RequestParam(required = false) String client,
            @RequestParam(required = false) String from,
            @RequestParam(required = false) String to) {

        String userEmail = getCurrentUserEmail();
        LocalDate today = zones.today(userEmail);
        LocalDate start = from == null ? today.withDayOfMonth(1) : LocalDate.parse(from);
        LocalDate end = to == null ? today : LocalDate.parse(to);

        return ResponseEntity.ok(service.preview(userEmail, client, start, end));
    }

    @PostMapping
    public ResponseEntity<InvoiceView> generate(@RequestBody GenerateRequest request) {
        ClientInvoice saved = service.generate(request, getCurrentUserEmail());
        return ResponseEntity.ok(InvoiceView.of(saved));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<InvoiceView> updateStatus(@PathVariable Long id, @RequestBody StatusRequest request) {
        ClientInvoice saved = service.updateStatus(id, request.getStatus(), getCurrentUserEmail());
        return ResponseEntity.ok(InvoiceView.of(saved));
    }

    @PostMapping("/{id}/send")
    public ResponseEntity<InvoiceView> send(@PathVariable Long id, @RequestBody SendRequest request) {
        return ResponseEntity.ok(InvoiceView.of(service.send(id, request, getCurrentUserEmail())));
    }

    @PostMapping("/{id}/void")
    public ResponseEntity<InvoiceView> voidInvoice(@PathVariable Long id) {
        return ResponseEntity.ok(InvoiceView.of(service.voidInvoice(id, getCurrentUserEmail())));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> delete(@PathVariable Long id) {
        service.delete(id, getCurrentUserEmail());
        return ResponseEntity.ok(Map.of("message", "Invoice deleted"));
    }
}
