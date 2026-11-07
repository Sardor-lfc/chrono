package com.example.backend;

import com.example.demo.config.CurrentUser;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/payment-methods")
public class PaymentMethodController {

    private static final Logger logger = LoggerFactory.getLogger(PaymentMethodController.class);

    private final PaymentMethodService paymentMethods;
    private final CurrentUser currentUser;

    public PaymentMethodController(PaymentMethodService paymentMethods, CurrentUser currentUser) {
        this.paymentMethods = paymentMethods;
        this.currentUser = currentUser;
    }

    @GetMapping
    public ResponseEntity<List<PaymentMethodDTO>> getAllPaymentMethods() {
        List<PaymentMethodDTO> dtos = paymentMethods.listFor(currentUser.email()).stream()
                .map(PaymentMethodDTO::fromEntity)
                .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PaymentMethodDTO> getPaymentMethodById(@PathVariable Long id) {
        return paymentMethods.findOwned(id, currentUser.email())
                .map(pm -> ResponseEntity.ok(PaymentMethodDTO.fromEntity(pm)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<PaymentMethodDTO> createPaymentMethod(@RequestBody PaymentMethodDTO dto) {
        String userId = currentUser.email();
        PaymentMethod saved = paymentMethods.create(dto, userId);
        logger.info("Payment method created for user: {}", userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(PaymentMethodDTO.fromEntity(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PaymentMethodDTO> updatePaymentMethod(@PathVariable Long id, @RequestBody PaymentMethodDTO dto) {
        return paymentMethods.update(id, dto, currentUser.email())
                .map(pm -> ResponseEntity.ok(PaymentMethodDTO.fromEntity(pm)))
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePaymentMethod(@PathVariable Long id) {
        return paymentMethods.delete(id, currentUser.email())
                ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
    }

    @PutMapping("/{id}/set-primary")
    public ResponseEntity<PaymentMethodDTO> setPrimaryPaymentMethod(@PathVariable Long id) {
        return paymentMethods.makePrimary(id, currentUser.email())
                .map(pm -> ResponseEntity.ok(PaymentMethodDTO.fromEntity(pm)))
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/stats")
    public ResponseEntity<PaymentMethodStatsDTO> getPaymentMethodStats() {
        String userId = currentUser.email();
        PaymentMethodStatsDTO stats = new PaymentMethodStatsDTO();
        stats.setTotalPaymentMethods((int) paymentMethods.count(userId));
        stats.setHasPrimaryMethod(paymentMethods.hasPrimary(userId));
        return ResponseEntity.ok(stats);
    }

    public static class PaymentMethodStatsDTO {
        private Integer totalPaymentMethods;
        private Boolean hasPrimaryMethod;

        public Integer getTotalPaymentMethods() { return totalPaymentMethods; }
        public void setTotalPaymentMethods(Integer totalPaymentMethods) { this.totalPaymentMethods = totalPaymentMethods; }
        public Boolean getHasPrimaryMethod() { return hasPrimaryMethod; }
        public void setHasPrimaryMethod(Boolean hasPrimaryMethod) { this.hasPrimaryMethod = hasPrimaryMethod; }
    }
}
