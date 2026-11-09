package com.example.backend.copilot;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Component;

import com.example.backend.copilot.tools.CopilotTool;
import com.example.backend.copilot.tools.ToolResult;
import com.fasterxml.jackson.databind.JsonNode;

// Every tool gets the caller's email and only works on that user's data,
// so the agent can never read or touch someone else's records.
@Component
public class CopilotTools {

    private static final Logger log = LoggerFactory.getLogger(CopilotTools.class);

    private final Map<String, CopilotTool> byName = new LinkedHashMap<>();

    public CopilotTools(List<CopilotTool> tools) {
        tools.forEach(tool -> byName.put(tool.name(), tool));
    }

    public List<Map<String, Object>> specs() {
        return byName.values().stream().map(CopilotTool::spec).collect(Collectors.toList());
    }

    public ToolResult run(String name, JsonNode args, String userEmail) {
        log.info("Agent tool '{}' for {}", name, userEmail);
        CopilotTool tool = byName.get(name);
        return tool != null ? tool.run(args, userEmail) : ToolResult.text("Unknown tool: " + name);
    }
}
