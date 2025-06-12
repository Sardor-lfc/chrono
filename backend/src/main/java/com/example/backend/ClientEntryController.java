package com.example.backend;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.atomic.AtomicLong;

@RestController
@RequestMapping("/api/clients")
@CrossOrigin(origins = "http://localhost:3000") // allow frontend requests
public class ClientEntryController {

    private static final Logger logger = LoggerFactory.getLogger(ClientEntryController.class);
    
    // In-memory storage for client entries
    private final List<ClientEntryDTO> clientEntries = new ArrayList<>();
    private final AtomicLong idGenerator = new AtomicLong(1);

    @PostMapping
    public ResponseEntity<ClientEntryDTO> createClientEntry(@RequestBody ClientEntryDTO entry) {
        logger.info("Received client entry:");
        logger.info("Start Time: {}", entry.getStartTime());
        logger.info("End Time: {}", entry.getEndTime());
        logger.info("Client: {}", entry.getClient());
        logger.info("Description: {}", entry.getDescription());

        // Generate ID and save client entry
        entry.setId(idGenerator.getAndIncrement());
        clientEntries.add(entry);
        
        logger.info("Client entry saved with ID: {}", entry.getId());
        return ResponseEntity.ok(entry);
    }

    @GetMapping
    public ResponseEntity<List<ClientEntryDTO>> getAllClientEntries() {
        logger.info("Fetching all client entries. Count: {}", clientEntries.size());
        return ResponseEntity.ok(clientEntries);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ClientEntryDTO> updateClientEntry(@PathVariable Long id, @RequestBody ClientEntryDTO updatedEntry) {
        logger.info("Updating client entry with ID: {}", id);
        
        for (int i = 0; i < clientEntries.size(); i++) {
            ClientEntryDTO entry = clientEntries.get(i);
            if (entry.getId().equals(id)) {
                updatedEntry.setId(id);
                clientEntries.set(i, updatedEntry);
                logger.info("Client entry updated: {}", updatedEntry.getClient());
                return ResponseEntity.ok(updatedEntry);
            }
        }
        
        logger.info("Client entry not found with ID: {}", id);
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteClientEntry(@PathVariable Long id) {
        logger.info("Deleting client entry with ID: {}", id);
        
        boolean removed = clientEntries.removeIf(entry -> entry.getId().equals(id));
        
        if (removed) {
            logger.info("Client entry deleted successfully");
            return ResponseEntity.ok("Client entry deleted successfully");
        } else {
            logger.info("Client entry not found with ID: {}", id);
            return ResponseEntity.notFound().build();
        }
    }
}