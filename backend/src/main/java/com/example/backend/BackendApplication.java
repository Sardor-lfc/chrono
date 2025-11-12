package com.example.backend;

import io.github.cdimascio.dotenv.Dotenv;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication(scanBasePackages = {"com.example.backend", "com.example.demo"})
@EnableJpaRepositories(basePackages = {"com.example.backend", "com.example.demo"})
@EntityScan(basePackages = {"com.example.backend", "com.example.demo"})
@org.springframework.scheduling.annotation.EnableScheduling
public class BackendApplication {
    public static void main(String[] args) {
        // Load .env file before starting Spring Boot
        Dotenv dotenv = Dotenv.configure()
            .directory("./")
            .ignoreIfMissing()
            .load();

        // Set environment variables from .env file
        dotenv.entries().forEach(entry ->
            System.setProperty(entry.getKey(), entry.getValue())
        );

        // Set active profile from SPRING_PROFILES_ACTIVE env var
        String activeProfile = dotenv.get("SPRING_PROFILES_ACTIVE");
        if (activeProfile != null) {
            System.setProperty("spring.profiles.active", activeProfile);
        }

        SpringApplication.run(BackendApplication.class, args);
    }
}
