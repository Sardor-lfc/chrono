package com.example.backend.copilot;

public class CopilotChatResponse {

    private String message;
    private Long conversationId;
    private String error;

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
}
