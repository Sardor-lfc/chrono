package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentMethodRepository extends JpaRepository<PaymentMethod, Long> {
    
    // Find all payment methods for a user (ordered by primary first, then by creation date)
    List<PaymentMethod> findByUserIdOrderByIsPrimaryDescCreatedAtAsc(String userId);
    
    // Count total payment methods for a user
    Long countByUserId(String userId);
    
    // Find primary payment method for a user
    Optional<PaymentMethod> findByUserIdAndIsPrimaryTrue(String userId);
    
    // Check if user has any payment methods
    boolean existsByUserId(String userId);
    
    // Count active payment methods for a user
    Long countByUserIdAndIsActiveTrue(String userId);

    void deleteByUserId(String userId);
}