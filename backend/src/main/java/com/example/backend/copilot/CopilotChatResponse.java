package com.example.backend.copilot;

import java.util.List;

public class CopilotChatResponse {

    private String message;
    private Long conversationId;
    private String error;
    private List<CopilotAction> actions;

    public CopilotChatResponse() {}

    public CopilotChatResponse(String message, Long conversationId) {
        this.message = message;
        this.conversationId = conversationId;
    }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public Long getConversationId() { return conversationId; }
    public void setConversationId(Long conversationId) { this.conversationId = conversationId; }

    public String getError() { return error; }
    public void setError(String error) { this.error = error; }

    public List<CopilotAction> getActions() { return actions; }
    public void setActions(List<CopilotAction> actions) { this.actions = actions; }
}
