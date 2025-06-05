package com.example.backend;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/clients")
@CrossOrigin(origins = "http://localhost:3000") // allow frontend requests
public class ClientEntryController {

    private static final Logger logger = LoggerFactory.getLogger(ClientEntryController.class);

    @PostMapping
    public String receiveClientEntry(@RequestBody ClientEntryDTO entry) {
        logger.info("Received client entry:");
        logger.info("Start Time: {}", entry.getStartTime());
        logger.info("End Time: {}", entry.getEndTime());
        logger.info("Client: {}", entry.getClient());
        logger.info("Description: {}", entry.getDescription());

        return "Client entry received successfully";
    }
}