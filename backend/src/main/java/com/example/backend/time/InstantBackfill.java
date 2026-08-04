package com.example.backend.time;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import com.example.backend.ActivityEntry;
import com.example.backend.ActivityEntryRepository;

// existing rows predate the instant columns and would drop out of any range query.
// stops finding work once the table has caught up, so it costs nothing after the first run
@Component
public class InstantBackfill implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(InstantBackfill.class);
    private static final int BATCH = 500;
    private static final int MAX_BATCHES = 40;

    private final ActivityEntryRepository activities;
    private final UserZone zones;

    public InstantBackfill(ActivityEntryRepository activities, UserZone zones) {
        this.activities = activities;
        this.zones = zones;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        int filled = 0;

        for (int batch = 0; batch < MAX_BATCHES; batch++) {
            List<ActivityEntry> pending = activities.findMissingInstants(PageRequest.of(0, BATCH));
            if (pending.isEmpty()) break;

            for (ActivityEntry entry : pending) {
                entry.syncInstants(zones.of(entry.getUserEmail()));
            }
            activities.saveAll(pending);
            filled += pending.size();

            if (pending.size() < BATCH) break;
        }

        if (filled > 0) {
            log.info("Backfilled start/end instants on {} activity entries", filled);
        }
    }
}
