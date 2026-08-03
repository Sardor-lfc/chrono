package com.example.backend.billing;

import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.backend.ClientEntry;
import com.example.backend.ClientEntryRepository;
import com.example.backend.ProjectEntry;
import com.example.backend.ProjectEntryRepository;

// project rate wins over client rate, it's the more specific of the two
@Service
public class RateResolver {

    private final ProjectEntryRepository projects;
    private final ClientEntryRepository clients;

    public RateResolver(ProjectEntryRepository projects, ClientEntryRepository clients) {
        this.projects = projects;
        this.clients = clients;
    }

    public record Resolved(Double rate, String clientName) {}

    public Resolved resolve(String userEmail, String projectName, String clientName) {
        Optional<ProjectEntry> project = findProject(userEmail, projectName);

        String client = clientName;
        if (client == null || client.isBlank()) {
            client = project.map(ProjectEntry::getClient).orElse(null);
        }

        Double rate = project.map(ProjectEntry::getHourlyRate).filter(r -> r > 0).orElse(null);
        if (rate == null) {
            rate = findClient(userEmail, client).map(ClientEntry::getHourlyRate).filter(r -> r > 0).orElse(null);
        }

        return new Resolved(rate, client);
    }

    private Optional<ProjectEntry> findProject(String userEmail, String projectName) {
        if (projectName == null || projectName.isBlank()) return Optional.empty();

        return projects.findByUserEmailWithFilters(userEmail, null, null).stream()
                .filter(p -> projectName.equalsIgnoreCase(p.getName()))
                .findFirst();
    }

    private Optional<ClientEntry> findClient(String userEmail, String clientName) {
        if (clientName == null || clientName.isBlank()) return Optional.empty();

        return clients.findByUserEmail(userEmail).stream()
                .filter(c -> clientName.equalsIgnoreCase(c.getClientName()))
                .findFirst();
    }
}
