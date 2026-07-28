package com.example.backend;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/payment-methods")
public class PaymentMethodController {

    private static final Logger logger = LoggerFactory.getLogger(PaymentMethodController.class);
    private final PaymentMethodRepository paymentMethodRepository;

    public PaymentMethodController(PaymentMethodRepository paymentMethodRepository) {
        this.paymentMethodRepository = paymentMethodRepository;
    }

    private String getCurrentUserEmail() {
        return SecurityContextHolder.getContext().getAuthentication().getName();
    }

    @GetMapping
    public ResponseEntity<List<PaymentMethodDTO>> getAllPaymentMethods() {
        String userId = getCurrentUserEmail();
        List<PaymentMethod> methods = paymentMethodRepository.findByUserIdOrderByIsPrimaryDescCreatedAtAsc(userId);
        List<PaymentMethodDTO> dtos = methods.stream()
                .map(PaymentMethodDTO::fromEntity)
                .collect(Collectors.toList());
        return ResponseEntity.ok(dtos);
    }

    // only return cards belonging to the caller
    private Optional<PaymentMethod> ownedMethod(Long id) {
        return paymentMethodRepository.findById(id)
                .filter(pm -> getCurrentUserEmail().equals(pm.getUserId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<PaymentMethodDTO> getPaymentMethodById(@PathVariable Long id) {
        return ownedMethod(id)
                .map(pm -> ResponseEntity.ok(PaymentMethodDTO.fromEntity(pm)))
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<PaymentMethodDTO> createPaymentMethod(@RequestBody PaymentMethodDTO dto) {
        String userId = getCurrentUserEmail();
        dto.setUserId(userId);

        Long existingCount = paymentMethodRepository.countByUserIdAndIsActiveTrue(userId);
        if (existingCount == 0) {
            dto.setIsPrimary(true);
        }

        PaymentMethod saved = paymentMethodRepository.save(dto.toEntity());
        logger.info("Payment method created for user: {}", userId);
        return ResponseEntity.status(HttpStatus.CREATED).body(PaymentMethodDTO.fromEntity(saved));
    }

    @PutMapping("/{id}")
    public ResponseEntity<PaymentMethodDTO> updatePaymentMethod(@PathVariable Long id, @RequestBody PaymentMethodDTO dto) {
        Optional<PaymentMethod> existing = ownedMethod(id);
        if (existing.isEmpty() || !existing.get().getIsActive()) {
            return ResponseEntity.notFound().build();
        }

        PaymentMethod method = existing.get();
        if (dto.getCardType() != null) method.setCardType(dto.getCardType());
        if (dto.getCardBrand() != null) method.setCardBrand(dto.getCardBrand());
        if (dto.getLastFour() != null) method.setLastFour(dto.getLastFour());
        if (dto.getExpiryMonth() != null) method.setExpiryMonth(dto.getExpiryMonth());
        if (dto.getExpiryYear() != null) method.setExpiryYear(dto.getExpiryYear());
        if (dto.getCardholderName() != null) method.setCardholderName(dto.getCardholderName());
        if (dto.getIsPrimary() != null) method.setIsPrimary(dto.getIsPrimary());

        PaymentMethod updated = paymentMethodRepository.save(method);
        return ResponseEntity.ok(PaymentMethodDTO.fromEntity(updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePaymentMethod(@PathVariable Long id) {
        Optional<PaymentMethod> existing = ownedMethod(id);
        if (existing.isEmpty()) {
            return ResponseEntity.notFound().build();
        }
        paymentMethodRepository.delete(existing.get());
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}/set-primary")
    public ResponseEntity<PaymentMethodDTO> setPrimaryPaymentMethod(@PathVariable Long id) {
        Optional<PaymentMethod> opt = ownedMethod(id);
        if (opt.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        PaymentMethod method = opt.get();
        String userId = method.getUserId();

        List<PaymentMethod> userMethods = paymentMethodRepository.findByUserIdOrderByIsPrimaryDescCreatedAtAsc(userId);
        for (PaymentMethod pm : userMethods) {
            pm.setIsPrimary(false);
            paymentMethodRepository.save(pm);
        }

        method.setIsPrimary(true);
        PaymentMethod updated = paymentMethodRepository.save(method);
        return ResponseEntity.ok(PaymentMethodDTO.fromEntity(updated));
    }

    @GetMapping("/stats")
    public ResponseEntity<PaymentMethodStatsDTO> getPaymentMethodStats() {
        String userId = getCurrentUserEmail();
        Long totalCount = paymentMethodRepository.countByUserId(userId);
        Optional<PaymentMethod> primaryMethod = paymentMethodRepository.findByUserIdAndIsPrimaryTrue(userId);

        PaymentMethodStatsDTO stats = new PaymentMethodStatsDTO();
        stats.setTotalPaymentMethods(totalCount.intValue());
        stats.setHasPrimaryMethod(primaryMethod.isPresent());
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
