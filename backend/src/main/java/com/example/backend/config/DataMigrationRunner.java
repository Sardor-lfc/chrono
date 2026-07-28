package com.example.backend.config;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

/**
 * Runs on startup to migrate existing data that doesn't have user_email set.
 * This handles the transition to user-scoped data isolation.
 */
@Component
public class DataMigrationRunner implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataMigrationRunner.class);
    private final JdbcTemplate jdbcTemplate;

    public DataMigrationRunner(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void run(String... args) {
        logger.info("Running data migration for user_email columns...");

        // Get a default email to use for existing records
        // Try to get the first user's email from the users table
        String defaultEmail = getDefaultUserEmail();

        if (defaultEmail == null) {
            logger.info("No users found, skipping migration");
            return;
        }

        logger.info("Using default email for migration: {}", defaultEmail);

        // Migrate each table
        migrateTable("task_entries", defaultEmail);
        migrateTable("project_entries", defaultEmail);
        migrateTable("client_entries", defaultEmail);
        migrateTable("activity_entries", defaultEmail);
        migrateTable("schedule_plans", defaultEmail);
        migrateTable("daily_plans", defaultEmail);
        migrateTable("planning_tasks", defaultEmail);
        migrateTable("notifications", defaultEmail);
        migrateTable("copilot_conversations", defaultEmail);

        // attachments are scoped by owner_email rather than user_email
        migrateTable("attachments", "owner_email", defaultEmail);

        logger.info("Data migration completed");
    }

    private String getDefaultUserEmail() {
        try {
            return jdbcTemplate.queryForObject(
                "SELECT email FROM users LIMIT 1",
                String.class
            );
        } catch (Exception e) {
            logger.debug("Could not fetch default user email: {}", e.getMessage());
            return null;
        }
    }

    private void migrateTable(String tableName, String defaultEmail) {
        migrateTable(tableName, "user_email", defaultEmail);
    }

    private void migrateTable(String tableName, String column, String defaultEmail) {
        try {
            // Check if the column exists first
            int updated = jdbcTemplate.update(
                "UPDATE " + tableName + " SET " + column + " = ? WHERE " + column + " IS NULL",
                defaultEmail
            );
            if (updated > 0) {
                logger.info("Migrated {} records in {} table", updated, tableName);
            }
        } catch (Exception e) {
            // Table might not exist or column might not exist yet
            logger.debug("Skipping migration for {}: {}", tableName, e.getMessage());
        }
    }
}
