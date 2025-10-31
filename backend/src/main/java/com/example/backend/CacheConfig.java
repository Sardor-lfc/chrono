package com.example.backend;

import org.springframework.cache.CacheManager;
import org.springframework.cache.annotation.EnableCaching;
import org.springframework.cache.concurrent.ConcurrentMapCacheManager;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Configuration for Spring Cache
 * Enables in-memory caching for frequently accessed data
 */
@Configuration
@EnableCaching
public class CacheConfig {

    /**
     * Define cache names for different data types
     * These caches will store data in memory to reduce database queries
     */
    @Bean
    public CacheManager cacheManager() {
        return new ConcurrentMapCacheManager(
            "clients",         // Cache for all clients
            "projects",        // Cache for all projects
            "teamMembers",     // Cache for all team members
            "distinctClients", // Cache for distinct client names
            "categories"       // Cache for activity categories
        );
    }
}
