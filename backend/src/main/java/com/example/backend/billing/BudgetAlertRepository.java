package com.example.backend.billing;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BudgetAlertRepository extends JpaRepository<BudgetAlert, Long> {

    boolean existsByProjectIdAndThreshold(Long projectId, int threshold);

    void deleteByProjectIdAndThresholdGreaterThanEqual(Long projectId, int threshold);
}
