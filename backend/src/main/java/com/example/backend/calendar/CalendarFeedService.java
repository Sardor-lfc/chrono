package com.example.backend.calendar;

import java.io.InputStream;
import java.net.Inet6Address;
import java.net.InetAddress;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import com.example.backend.exception.BadRequestException;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.time.UserZone;

@Service
public class CalendarFeedService {

    private static final Logger log = LoggerFactory.getLogger(CalendarFeedService.class);
    private static final int MAX_BYTES = 5 * 1024 * 1024;
    private static final int MAX_FEEDS = 10;
    private static final Duration CACHE_FOR = Duration.ofMinutes(10);

    private record Cached(String body, Instant fetchedAt) {
    }

    public record EventsResult(List<ExternalEvent> events, List<String> failed) {
    }

    private final CalendarFeedRepository feeds;
    private final UserZone zones;
    private final Map<Long, Cached> cache = new ConcurrentHashMap<>();
    private final HttpClient http = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(5))
            .followRedirects(HttpClient.Redirect.NEVER)
            .build();

    public CalendarFeedService(CalendarFeedRepository feeds, UserZone zones) {
        this.feeds = feeds;
        this.zones = zones;
    }

    public List<CalendarFeed> list(String userEmail) {
        return feeds.findByUserEmailOrderByCreatedAtAsc(userEmail);
    }

    public CalendarFeed add(String name, String rawUrl, String userEmail) {
        if (feeds.countByUserEmail(userEmail) >= MAX_FEEDS) {
            throw new BadRequestException("You can connect up to " + MAX_FEEDS + " calendars");
        }
        String url = normalize(rawUrl);
        String body = download(url);
        if (!body.contains("BEGIN:VCALENDAR")) {
            throw new BadRequestException("url", "That link didn't return a calendar. Use the secret iCal address, not the public page link.");
        }

        CalendarFeed feed = new CalendarFeed();
        feed.setUserEmail(userEmail);
        feed.setName(name == null || name.isBlank() ? "Calendar" : name.trim());
        feed.setUrl(url);
        CalendarFeed saved = feeds.save(feed);
        cache.put(saved.getId(), new Cached(body, Instant.now()));
        return saved;
    }

    public void remove(Long id, String userEmail) {
        CalendarFeed feed = feeds.findByIdAndUserEmail(id, userEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Calendar", "id", id));
        feeds.delete(feed);
        cache.remove(id);
    }

    public EventsResult events(String userEmail, LocalDate from, LocalDate to) {
        if (to.isBefore(from) || ChronoUnit.DAYS.between(from, to) > 62) {
            throw new BadRequestException("Pick a range of up to 62 days");
        }
        ZoneId zone = zones.of(userEmail);
        List<ExternalEvent> events = new ArrayList<>();
        List<String> failed = new ArrayList<>();

        for (CalendarFeed feed : list(userEmail)) {
            try {
                events.addAll(IcsParser.parse(bodyOf(feed), zone, from, to, feed.getName()));
            } catch (Exception err) {
                log.warn("Calendar feed {} failed for {}: {}", feed.getId(), userEmail, err.getMessage());
                failed.add(feed.getName());
            }
        }
        return new EventsResult(events, failed);
    }

    private String bodyOf(CalendarFeed feed) {
        Cached hit = cache.get(feed.getId());
        if (hit != null && hit.fetchedAt().plus(CACHE_FOR).isAfter(Instant.now())) return hit.body();

        String body = download(feed.getUrl());
        cache.put(feed.getId(), new Cached(body, Instant.now()));
        return body;
    }

    private String normalize(String raw) {
        if (raw == null || raw.isBlank()) throw new BadRequestException("url", "Paste the calendar's iCal link");
        String url = raw.trim();
        if (url.regionMatches(true, 0, "webcal://", 0, 9)) url = "https://" + url.substring(9);

        URI uri;
        try {
            uri = URI.create(url);
        } catch (IllegalArgumentException err) {
            throw new BadRequestException("url", "That doesn't look like a link");
        }
        String scheme = uri.getScheme() == null ? "" : uri.getScheme().toLowerCase();
        if (!scheme.equals("https") && !scheme.equals("http") || uri.getHost() == null) {
            throw new BadRequestException("url", "The link has to start with https://");
        }
        return url;
    }

    private String download(String url) {
        URI uri = URI.create(url);
        checkHost(uri.getHost());

        HttpRequest req = HttpRequest.newBuilder(uri)
                .timeout(Duration.ofSeconds(10))
                .header("User-Agent", "Chrono calendar sync")
                .GET()
                .build();
        try {
            HttpResponse<InputStream> res = http.send(req, HttpResponse.BodyHandlers.ofInputStream());
            try (InputStream in = res.body()) {
                if (res.statusCode() != 200) {
                    throw new BadRequestException("url", "The calendar server answered with HTTP " + res.statusCode());
                }
                byte[] bytes = in.readNBytes(MAX_BYTES + 1);
                if (bytes.length > MAX_BYTES) throw new BadRequestException("url", "That calendar is too big to import");
                return new String(bytes, StandardCharsets.UTF_8);
            }
        } catch (BadRequestException err) {
            throw err;
        } catch (InterruptedException err) {
            Thread.currentThread().interrupt();
            throw new BadRequestException("url", "Calendar download was interrupted");
        } catch (Exception err) {
            throw new BadRequestException("url", "Couldn't reach that calendar: " + err.getMessage());
        }
    }

    private void checkHost(String host) {
        try {
            for (InetAddress addr : InetAddress.getAllByName(host)) {
                boolean uniqueLocal = addr instanceof Inet6Address && (addr.getAddress()[0] & 0xfe) == 0xfc;
                if (addr.isLoopbackAddress() || addr.isSiteLocalAddress() || addr.isLinkLocalAddress()
                        || addr.isAnyLocalAddress() || addr.isMulticastAddress() || uniqueLocal) {
                    throw new BadRequestException("url", "That address isn't allowed");
                }
            }
        } catch (BadRequestException err) {
            throw err;
        } catch (Exception err) {
            throw new BadRequestException("url", "Couldn't find that calendar server");
        }
    }
}
