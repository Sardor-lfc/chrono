package com.example.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/payment-methods")
@CrossOrigin(origins = "http://localhost:3000")
public class PaymentMethodController {
    
    @Autowired
    private PaymentMethodRepository paymentMethodRepository;
    
    // Get all payment methods for a user
    @GetMapping
    public ResponseEntity<List<PaymentMethodDTO>> getAllPaymentMethods(@RequestParam(defaultValue = "user1") String userId) {
        try {
            List<PaymentMethod> paymentMethods = paymentMethodRepository.findActivePaymentMethodsByUserId(userId);
            List<PaymentMethodDTO> paymentMethodDTOs = paymentMethods.stream()
                    .map(PaymentMethodDTO::fromEntity)
                    .collect(Collectors.toList());
            return ResponseEntity.ok(paymentMethodDTOs);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    // Get payment method by ID
    @GetMapping("/{id}")
    public ResponseEntity<PaymentMethodDTO> getPaymentMethodById(@PathVariable Long id) {
        try {
            Optional<PaymentMethod> paymentMethod = paymentMethodRepository.findById(id);
            if (paymentMethod.isPresent() && paymentMethod.get().getIsActive()) {
                return ResponseEntity.ok(PaymentMethodDTO.fromEntity(paymentMethod.get()));
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    // Create new payment method
    @PostMapping
    public ResponseEntity<PaymentMethodDTO> createPaymentMethod(@RequestBody PaymentMethodDTO paymentMethodDTO) {
        try {
            // Set default user if not provided
            if (paymentMethodDTO.getUserId() == null || paymentMethodDTO.getUserId().isEmpty()) {
                paymentMethodDTO.setUserId("user1");
            }
            
            // If this is the first payment method for the user, make it primary
            Long existingCount = paymentMethodRepository.countByUserIdAndIsActiveTrue(paymentMethodDTO.getUserId());
            if (existingCount == 0) {
                paymentMethodDTO.setIsPrimary(true);
            }
            
            // Convert DTO to Entity and save
            PaymentMethod paymentMethod = paymentMethodDTO.toEntity();
            PaymentMethod savedPaymentMethod = paymentMethodRepository.save(paymentMethod);
            
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(PaymentMethodDTO.fromEntity(savedPaymentMethod));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    // Update existing payment method
    @PutMapping("/{id}")
    public ResponseEntity<PaymentMethodDTO> updatePaymentMethod(@PathVariable Long id, @RequestBody PaymentMethodDTO paymentMethodDTO) {
        try {
            Optional<PaymentMethod> existingPaymentMethod = paymentMethodRepository.findById(id);
            if (existingPaymentMethod.isPresent() && existingPaymentMethod.get().getIsActive()) {
                PaymentMethod paymentMethod = existingPaymentMethod.get();
                
                // Update fields
                if (paymentMethodDTO.getCardType() != null) paymentMethod.setCardType(paymentMethodDTO.getCardType());
                if (paymentMethodDTO.getCardBrand() != null) paymentMethod.setCardBrand(paymentMethodDTO.getCardBrand());
                if (paymentMethodDTO.getLastFour() != null) paymentMethod.setLastFour(paymentMethodDTO.getLastFour());
                if (paymentMethodDTO.getExpiryMonth() != null) paymentMethod.setExpiryMonth(paymentMethodDTO.getExpiryMonth());
                if (paymentMethodDTO.getExpiryYear() != null) paymentMethod.setExpiryYear(paymentMethodDTO.getExpiryYear());
                if (paymentMethodDTO.getCardholderName() != null) paymentMethod.setCardholderName(paymentMethodDTO.getCardholderName());
                if (paymentMethodDTO.getIsPrimary() != null) paymentMethod.setIsPrimary(paymentMethodDTO.getIsPrimary());
                
                PaymentMethod updatedPaymentMethod = paymentMethodRepository.save(paymentMethod);
                return ResponseEntity.ok(PaymentMethodDTO.fromEntity(updatedPaymentMethod));
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    // Delete payment method (soft delete)
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePaymentMethod(@PathVariable Long id) {
        try {
            Optional<PaymentMethod> paymentMethod = paymentMethodRepository.findById(id);
            if (paymentMethod.isPresent() && paymentMethod.get().getIsActive()) {
                PaymentMethod method = paymentMethod.get();
                method.setIsActive(false); // Soft delete
                paymentMethodRepository.save(method);
                return ResponseEntity.noContent().build();
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    // Set payment method as primary
    @PutMapping("/{id}/set-primary")
    public ResponseEntity<PaymentMethodDTO> setPrimaryPaymentMethod(@PathVariable Long id) {
        try {
            Optional<PaymentMethod> paymentMethod = paymentMethodRepository.findById(id);
            if (paymentMethod.isPresent() && paymentMethod.get().getIsActive()) {
                PaymentMethod method = paymentMethod.get();
                String userId = method.getUserId();
                
                // Remove primary status from all other payment methods for this user
                List<PaymentMethod> userPaymentMethods = paymentMethodRepository.findByUserIdAndIsActiveTrue(userId);
                for (PaymentMethod pm : userPaymentMethods) {
                    pm.setIsPrimary(false);
                    paymentMethodRepository.save(pm);
                }
                
                // Set this payment method as primary
                method.setIsPrimary(true);
                PaymentMethod updatedPaymentMethod = paymentMethodRepository.save(method);
                
                return ResponseEntity.ok(PaymentMethodDTO.fromEntity(updatedPaymentMethod));
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    // Get payment method statistics for a user
    @GetMapping("/stats")
    public ResponseEntity<PaymentMethodStatsDTO> getPaymentMethodStats(@RequestParam(defaultValue = "user1") String userId) {
        try {
            Long totalCount = paymentMethodRepository.countByUserIdAndIsActiveTrue(userId);
            Optional<PaymentMethod> primaryMethod = paymentMethodRepository.findByUserIdAndIsPrimaryTrueAndIsActiveTrue(userId);
            
            PaymentMethodStatsDTO stats = new PaymentMethodStatsDTO();
            stats.setTotalPaymentMethods(totalCount.intValue());
            stats.setHasPrimaryMethod(primaryMethod.isPresent());
            
            return ResponseEntity.ok(stats);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
    
    // Inner class for payment method statistics
    public static class PaymentMethodStatsDTO {
        private Integer totalPaymentMethods;
        private Boolean hasPrimaryMethod;
        
        public Integer getTotalPaymentMethods() {
            return totalPaymentMethods;
        }
        
        public void setTotalPaymentMethods(Integer totalPaymentMethods) {
            this.totalPaymentMethods = totalPaymentMethods;
        }
        
        public Boolean getHasPrimaryMethod() {
            return hasPrimaryMethod;
        }
        
        public void setHasPrimaryMethod(Boolean hasPrimaryMethod) {
            this.hasPrimaryMethod = hasPrimaryMethod;
        }
    }
}