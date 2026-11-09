package com.example.backend.copilot.tools;

import com.fasterxml.jackson.databind.JsonNode;

import java.time.LocalDate;

final class ToolArgs {

    private ToolArgs() {}

    static String text(JsonNode args, String field) {
        if (args == null || !args.hasNonNull(field)) return null;
        String value = args.get(field).asText().trim();
        return value.isEmpty() ? null : value;
    }

    static Boolean flag(JsonNode args, String field) {
        return args != null && args.hasNonNull(field) ? args.get(field).asBoolean() : null;
    }

    static Double number(JsonNode args, String field) {
        return args != null && args.hasNonNull(field) ? args.get(field).asDouble() : null;
    }

    static LocalDate date(String raw, LocalDate fallback) {
        if (raw == null) return fallback;
        try {
            return LocalDate.parse(raw);
        } catch (Exception err) {
            return fallback;
        }
    }
}
