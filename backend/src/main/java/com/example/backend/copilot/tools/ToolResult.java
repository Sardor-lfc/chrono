package com.example.backend.copilot.tools;

import com.example.backend.copilot.CopilotAction;

// reads only return text for the model, writes also carry the action so the UI can show what changed
public record ToolResult(String content, CopilotAction action) {

    public static ToolResult text(String content) {
        return new ToolResult(content, null);
    }

    public static ToolResult done(String type, String summary, Long entityId) {
        return new ToolResult(summary, new CopilotAction(type, summary, entityId));
    }
}
