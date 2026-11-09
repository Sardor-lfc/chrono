package com.example.backend.copilot.tools;

import com.fasterxml.jackson.databind.JsonNode;

import java.util.Map;

// One action the copilot agent can take. Adding a new tool means adding a new
// @Component that implements this, nothing else has to change.
public interface CopilotTool {

    String name();

    Map<String, Object> spec();

    ToolResult run(JsonNode args, String userEmail);
}
