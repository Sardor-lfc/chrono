package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentMethodRepository extends JpaRepository<PaymentMethod, Long> {
    
    // Find all active payment methods for a user
    @Query("SELECT pm FROM PaymentMethod pm WHERE pm.userId = :userId AND pm.isActive = true ORDER BY pm.isPrimary DESC, pm.createdAt ASC")
    List<PaymentMethod> findActivePaymentMethodsByUserId(@Param("userId") String userId);
    
    // Find all payment methods for a user (including inactive)
    List<PaymentMethod> findByUserIdOrderByIsPrimaryDescCreatedAtAsc(String userId);
    
    // Find active payment methods for a user
    List<PaymentMethod> findByUserIdAndIsActiveTrue(String userId);
    
    // Count active payment methods for a user
    Long countByUserIdAndIsActiveTrue(String userId);
    
    // Find primary payment method for a user
    Optional<PaymentMethod> findByUserIdAndIsPrimaryTrueAndIsActiveTrue(String userId);
    
    // Check if user has any payment methods
    boolean existsByUserIdAndIsActiveTrue(String userId);
}