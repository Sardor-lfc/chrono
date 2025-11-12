package com.example.backend.gamification.config;

import java.time.Clock;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class GamificationConfig {

    @Bean
    public Clock systemClock() {
        return Clock.systemDefaultZone();
    }
}

