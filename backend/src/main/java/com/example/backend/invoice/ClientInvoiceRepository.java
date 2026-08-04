package com.example.backend.invoice;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ClientInvoiceRepository extends JpaRepository<ClientInvoice, Long> {

    List<ClientInvoice> findByUserEmailOrderByIssueDateDesc(String userEmail);

    List<ClientInvoice> findByUserEmailAndStatusOrderByIssueDateDesc(String userEmail, InvoiceStatus status);

    Optional<ClientInvoice> findByIdAndUserEmail(Long id, String userEmail);

    @Query("SELECT COUNT(i) FROM ClientInvoice i WHERE i.userEmail = :userEmail AND i.number LIKE :prefix%")
    long countWithPrefix(@Param("userEmail") String userEmail, @Param("prefix") String prefix);
}
