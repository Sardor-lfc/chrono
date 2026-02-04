package com.example.backend.copilot;

import java.util.List;
import java.util.Map;

public class CopilotChatRequest {

    private List<ChatMsg> messages;
    private Map<String, Object> context;
    private Long conversationId; // null = new conversation

    public List<ChatMsg> getMessages() { return messages; }
    public void setMessages(List<ChatMsg> messages) { this.messages = messages; }

    public Map<String, Object> getContext() { return context; }
    public void setContext(Map<String, Object> context) { this.context = context; }

    public Long getConversationId() { return conversationId; }
    public void setConversationId(Long conversationId) { this.conversationId = conversationId; }

    public static class ChatMsg {
        private String role;
        private String content;

        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }

        public String getContent() { return content; }
        public void setContent(String content) { this.content = content; }
    }
}
