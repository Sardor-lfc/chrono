package com.example.backend.voice;

import com.example.backend.ActivityEntry;
import com.example.backend.ActivityEntryRepository;
import com.example.backend.ai.OpenAiClient;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Turns a transcribed voice command ("logged two hours on the Acme redesign this
 * morning") into a structured time entry. The model does the language part; we
 * keep it honest by handing it the user's existing categories and the real clock.
 */
@Service
public class VoiceService {

    private static final Logger log = LoggerFactory.getLogger(VoiceService.class);
    private static final String MODEL = "gpt-4o-mini";
    private static final DateTimeFormatter HHMM = DateTimeFormatter.ofPattern("HH:mm");

    private final OpenAiClient openAi;
    private final ActivityEntryRepository activityRepo;
    private final ObjectMapper mapper = new ObjectMapper();

    public VoiceService(OpenAiClient openAi, ActivityEntryRepository activityRepo) {
        this.openAi = openAi;
        this.activityRepo = activityRepo;
    }

    public ParsedTimeEntry interpret(String userEmail, String transcript) {
        if (transcript == null || transcript.isBlank()) {
            throw new IllegalArgumentException("Transcript is empty");
        }

        List<String> knownCategories = activityRepo.findDistinctCategoriesByUserEmail(userEmail);
        JsonNode parsed = askModel(transcript, knownCategories);

        ParsedTimeEntry entry = new ParsedTimeEntry();
        entry.setCategory(parsed.path("category").asText("General"));
        entry.setDate(parsed.path("date").asText(LocalDate.now().toString()));
        entry.setStartTime(parsed.path("startTime").asText(null));
        entry.setEndTime(parsed.path("endTime").asText(null));
        entry.setNote(parsed.path("note").asText(null));

        fillMissingTimes(entry);
        entry.setHours(durationHours(entry.getStartTime(), entry.getEndTime()));
        entry.setMatchedExisting(matchesKnown(entry.getCategory(), knownCategories));
        return entry;
    }

    public ActivityEntry save(String userEmail, ParsedTimeEntry entry) {
        ActivityEntry activity = new ActivityEntry(entry.getStartTime(), entry.getEndTime(),
                entry.getCategory() != null ? entry.getCategory() : "General");
        activity.setUserEmail(userEmail);
        if (entry.getDate() != null && !entry.getDate().isBlank()) {
            activity.setEntryDate(LocalDate.parse(entry.getDate()));
        }
        ActivityEntry saved = activityRepo.save(activity);
        log.info("Saved voice time entry {} for {}", saved.getId(), userEmail);
        return saved;
    }

    private JsonNode askModel(String transcript, List<String> knownCategories) {
        String categoryHint = knownCategories.isEmpty()
                ? "The user has no existing categories yet."
                : "Prefer one of the user's existing categories when it fits: " + String.join(", ", knownCategories) + ".";

        String prompt = """
            Pull a single time entry out of this spoken sentence and reply with JSON only.

            Now: %s (date %s).
            %s

            Fields:
            - category: what the time was spent on, short.
            - startTime, endTime: 24h "HH:mm". If the sentence only gives a duration,
              assume the work just finished, so endTime is the current time and startTime
              is that minus the duration.
            - date: "YYYY-MM-DD", default today.
            - note: one short line only if you had to assume something, otherwise "".

            Sentence: "%s"
            """.formatted(LocalTime.now().format(HHMM), LocalDate.now(), categoryHint, transcript);

        Map<String, Object> body = new HashMap<>();
        body.put("model", MODEL);
        body.put("temperature", 0.2);
        body.put("response_format", Map.of("type", "json_object"));
        body.put("messages", List.of(
                Map.of("role", "system", "content", "You extract structured time entries. Reply with JSON only."),
                Map.of("role", "user", "content", prompt)));

        JsonNode content = openAi.chat(body).path("choices").get(0).path("message").path("content");
        try {
            return mapper.readTree(content.asText());
        } catch (Exception e) {
            throw new RuntimeException("Model returned something we couldn't read", e);
        }
    }

    private void fillMissingTimes(ParsedTimeEntry entry) {
        if (isBlank(entry.getEndTime())) {
            entry.setEndTime(LocalTime.now().format(HHMM));
        }
        if (isBlank(entry.getStartTime())) {
            // no duration we could use, fall back to a one hour block
            LocalTime end = parse(entry.getEndTime());
            entry.setStartTime((end != null ? end : LocalTime.now()).minusHours(1).format(HHMM));
        }
    }

    private double durationHours(String start, String end) {
        LocalTime s = parse(start);
        LocalTime e = parse(end);
        if (s == null || e == null) return 0;
        long minutes = ChronoUnit.MINUTES.between(s, e);
        if (minutes < 0) minutes += 24 * 60;
        return Math.round(minutes / 60.0 * 10.0) / 10.0;
    }

    private boolean matchesKnown(String category, List<String> known) {
        if (category == null) return false;
        return known.stream().anyMatch(c -> c.equalsIgnoreCase(category));
    }

    private LocalTime parse(String value) {
        if (isBlank(value)) return null;
        try {
            return LocalTime.parse(value.length() > 5 ? value.substring(0, 5) : value);
        } catch (Exception e) {
            return null;
        }
    }

    private boolean isBlank(String value) {
        return value == null || value.isBlank() || "null".equals(value);
    }
}
