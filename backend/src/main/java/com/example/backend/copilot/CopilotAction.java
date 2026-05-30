package com.example.backend.copilot;

 
public class CopilotAction {

    private String type;
    private String summary;
    private Long entityId;

    public CopilotAction() {}

    public CopilotAction(String type, String summary, Long entityId) {
        this.type = type;
        this.summary = summary;
        this.entityId = entityId;
    }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getSummary() { return summary; }
    public void setSummary(String summary) { this.summary = summary; }

    public Long getEntityId() { return entityId; }
    public void setEntityId(Long entityId) { this.entityId = entityId; }
}
