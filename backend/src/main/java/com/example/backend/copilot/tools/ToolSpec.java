package com.example.backend.copilot.tools;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

// builds the OpenAI function-calling shape so each tool only lists its own fields
final class ToolSpec {

    private ToolSpec() {}

    static Map<String, Object> function(String name, String description,
                                        Map<String, Object> properties, List<String> required) {
        Map<String, Object> schema = new LinkedHashMap<>();
        schema.put("type", "object");
        schema.put("properties", properties);
        schema.put("required", required);

        return Map.of("type", "function", "function", Map.of(
                "name", name,
                "description", description,
                "parameters", schema));
    }

    static Map<String, Object> prop(String type, String description) {
        return Map.of("type", type, "description", description);
    }
}
