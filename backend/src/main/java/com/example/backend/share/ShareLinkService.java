package com.example.backend.share;

import java.security.SecureRandom;
import java.time.LocalDateTime;
import java.util.Base64;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.example.backend.exception.BadRequestException;
import com.example.backend.exception.ResourceNotFoundException;

@Service
public class ShareLinkService {

    private final SecureRandom random = new SecureRandom();
    private final ClientShareLinkRepository links;
    private final String appUrl;

    public ShareLinkService(ClientShareLinkRepository links, @Value("${chrono.app-url:http://localhost:3000}") String appUrl) {
        this.links = links;
        this.appUrl = appUrl.replaceAll("/+$", "");
    }

    public ClientShareLink linkFor(String userEmail, String clientName) {
        if (clientName == null || clientName.isBlank()) {
            throw new BadRequestException("clientName", "Client name is required");
        }

        return links.findFirstByUserEmailAndClientNameIgnoreCaseAndRevokedFalse(userEmail, clientName.trim())
                .orElseGet(() -> {
                    ClientShareLink link = new ClientShareLink();
                    link.setUserEmail(userEmail);
                    link.setClientName(clientName.trim());
                    link.setToken(newToken());
                    return links.save(link);
                });
    }

    public List<ClientShareLink> list(String userEmail) {
        return links.findByUserEmailAndRevokedFalseOrderByCreatedAtDesc(userEmail);
    }

    public void revoke(Long id, String userEmail) {
        ClientShareLink link = links.findByIdAndUserEmail(id, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Share link", "id", id));
        link.setRevoked(true);
        links.save(link);
    }

    public ClientShareLink resolve(String token) {
        ClientShareLink link = links.findByTokenAndRevokedFalse(token)
                .orElseThrow(() -> new ResourceNotFoundException("This link is no longer valid. Ask for a new one."));
        link.setLastViewedAt(LocalDateTime.now());
        return links.save(link);
    }

    public String urlFor(ClientShareLink link) {
        return appUrl + "/share/" + link.getToken();
    }

    private String newToken() {
        byte[] bytes = new byte[32];
        random.nextBytes(bytes);
        return Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
    }
}
