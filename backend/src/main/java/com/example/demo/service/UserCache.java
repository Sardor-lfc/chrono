package com.example.demo.service;

import com.example.demo.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataAccessException;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.time.Duration;

@Service
public class UserCache {

    private static final Logger log = LoggerFactory.getLogger(UserCache.class);
    private static final Duration TTL = Duration.ofMinutes(10);

    private final StringRedisTemplate redis;
    private final UserRepository users;

    public UserCache(StringRedisTemplate redis, UserRepository users) {
        this.redis = redis;
        this.users = users;
    }

    public boolean exists(String email) {
        String key = "user-exists:" + email;
        try {
            if (Boolean.TRUE.equals(redis.hasKey(key))) return true;

            boolean found = users.existsByEmail(email);
            if (found) redis.opsForValue().set(key, "1", TTL);
            return found;
        } catch (DataAccessException err) {
            log.warn("Redis unavailable, checking user {} in the database: {}", email, err.getMessage());
            return users.existsByEmail(email);
        }
    }

    public void evict(String email) {
        try {
            redis.delete("user-exists:" + email);
        } catch (DataAccessException err) {
            log.warn("Could not evict user {} from Redis: {}", email, err.getMessage());
        }
    }
}
