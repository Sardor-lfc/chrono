package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ActivityEntryRepository extends JpaRepository<ActivityEntry, Long> {
    
    // Find activities by category
    List<ActivityEntry> findByCategory(String category);
    
    // Find activities within a date range (assuming startTime is in a parseable format)
    @Query("SELECT a FROM ActivityEntry a WHERE a.startTime >= :startDate AND a.endTime <= :endDate")
    List<ActivityEntry> findActivitiesInDateRange(@Param("startDate") String startDate, @Param("endDate") String endDate);
    
    // Find activities by category with filtering options
    @Query("SELECT a FROM ActivityEntry a WHERE " +
           "(:category IS NULL OR :category = '' OR :category = 'all' OR a.category = :category)")
    List<ActivityEntry> findActivitiesWithFilters(@Param("category") String category);
    
    // Get unique list of categories for dropdown filter
    @Query("SELECT DISTINCT a.category FROM ActivityEntry a WHERE a.category IS NOT NULL AND a.category != ''")
    List<String> findDistinctCategories();
    
    // Order activities by creation date (most recent first)
    List<ActivityEntry> findAllByOrderByCreatedAtDesc();
} 