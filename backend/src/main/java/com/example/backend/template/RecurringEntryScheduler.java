package com.example.backend.template;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class RecurringEntryScheduler {

    private static final Logger log = LoggerFactory.getLogger(RecurringEntryScheduler.class);

    private final EntryTemplateService templates;

    public RecurringEntryScheduler(EntryTemplateService templates) {
        this.templates = templates;
    }

    @Scheduled(fixedDelayString = "${chrono.templates.check-ms:600000}", initialDelay = 60000)
    public void run() {
        int made = templates.generateDue();
        if (made > 0) log.info("Created {} recurring entries", made);
    }
}
