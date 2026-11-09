package com.example.backend.copilot.tools;

import com.example.backend.ProjectEntry;
import com.example.backend.ProjectService;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

@Component
public class ListProjectsTool implements CopilotTool {

    private final ProjectService projects;

    public ListProjectsTool(ProjectService projects) {
        this.projects = projects;
    }

    @Override
    public String name() {
        return "list_projects";
    }

    @Override
    public Map<String, Object> spec() {
        return ToolSpec.function(name(),
                "List the user's projects with status, budget and time spent.",
                Map.of(), List.of());
    }

    @Override
    public ToolResult run(JsonNode args, String userEmail) {
        List<ProjectEntry> list = projects.listFiltered(userEmail, null, null);
        if (list.isEmpty()) return ToolResult.text("The user has no projects yet.");

        StringBuilder sb = new StringBuilder("Projects:\n");
        for (ProjectEntry p : list) {
            sb.append("- ").append(p.getName());
            if (p.getClient() != null) sb.append(" (client: ").append(p.getClient()).append(")");
            sb.append(" — status ").append(p.getStatus() != null ? p.getStatus().wire() : "unknown");
            sb.append(", budget ").append(p.getBudgetHours() != null ? p.getBudgetHours() : 0).append("h");
            sb.append(", spent ").append(p.getTimeSpent() != null ? p.getTimeSpent() : 0).append("h\n");
        }
        return ToolResult.text(sb.toString());
    }
}
