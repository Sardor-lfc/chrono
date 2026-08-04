package com.example.backend.time;

import java.time.LocalDate;
import java.time.ZoneId;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import com.example.demo.repository.UserRepository;

// "today" has to be resolved in the user's own zone, otherwise someone tracking in Tashkent
// gets their evening filed under the server's yesterday
@Service
public class UserZone {

    private static final Logger log = LoggerFactory.getLogger(UserZone.class);

    private final UserRepository users;

    public UserZone(UserRepository users) {
        this.users = users;
    }

    public ZoneId of(String userEmail) {
        if (userEmail == null) return ZoneId.systemDefault();

        return users.findByEmail(userEmail)
                .map(u -> parse(u.getTimezone()))
                .orElseGet(ZoneId::systemDefault);
    }

    public LocalDate today(String userEmail) {
        return LocalDate.now(of(userEmail));
    }

    private ZoneId parse(String raw) {
        if (raw == null || raw.isBlank()) return ZoneId.systemDefault();
        try {
            return ZoneId.of(raw.trim());
        } catch (Exception err) {
            log.debug("Unusable timezone '{}' on profile, using server default", raw);
            return ZoneId.systemDefault();
        }
    }
}
