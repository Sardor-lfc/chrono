package com.example.backend.expense;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface ExpenseRepository extends JpaRepository<Expense, Long> {

    List<Expense> findByUserEmailOrderByExpenseDateDesc(String userEmail);

    Optional<Expense> findByIdAndUserEmail(Long id, String userEmail);

    List<Expense> findByInvoiceId(Long invoiceId);

    @Query("SELECT e FROM Expense e WHERE e.userEmail = :userEmail AND e.billable = true " +
           "AND e.invoiceId IS NULL AND e.expenseDate BETWEEN :from AND :to " +
           "AND (:client IS NULL OR LOWER(e.clientName) = LOWER(:client)) " +
           "ORDER BY e.expenseDate ASC")
    List<Expense> findUnbilled(@Param("userEmail") String userEmail,
                               @Param("client") String client,
                               @Param("from") LocalDate from,
                               @Param("to") LocalDate to);
}
