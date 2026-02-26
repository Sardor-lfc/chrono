package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentMethodRepository extends JpaRepository<PaymentMethod, Long> {

    List<PaymentMethod> findByUserIdOrderByIsPrimaryDescCreatedAtAsc(String userId);

    Long countByUserId(String userId);

    Optional<PaymentMethod> findByUserIdAndIsPrimaryTrue(String userId);

    boolean existsByUserId(String userId);

    Long countByUserIdAndIsActiveTrue(String userId);

    void deleteByUserId(String userId);
}
