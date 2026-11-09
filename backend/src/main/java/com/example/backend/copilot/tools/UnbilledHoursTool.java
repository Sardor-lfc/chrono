package com.example.backend.copilot.tools;

import com.example.backend.invoice.InvoiceDTOs.UnbilledGroup;
import com.example.backend.invoice.InvoiceDTOs.UnbilledPreview;
import com.example.backend.invoice.InvoiceService;
import com.example.backend.time.UserZone;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import static com.example.backend.copilot.tools.ToolSpec.prop;

@Component
public class UnbilledHoursTool implements CopilotTool {

    private final InvoiceService invoices;
    private final UserZone zones;

    public UnbilledHoursTool(InvoiceService invoices, UserZone zones) {
        this.invoices = invoices;
        this.zones = zones;
    }

    @Override
    public String name() {
        return "unbilled_hours";
    }

    @Override
    public Map<String, Object> spec() {
        return ToolSpec.function(name(),
                "Show the hours for a client that are billable but have not been invoiced yet. Use before drafting an invoice.",
                Map.of(
                    "client", prop("string", "Client name. Omit for all clients."),
                    "from", prop("string", "Start of the period, YYYY-MM-DD. Defaults to the start of this month."),
                    "to", prop("string", "End of the period, YYYY-MM-DD. Defaults to today.")
                ), List.of());
    }

    @Override
    public ToolResult run(JsonNode args, String userEmail) {
        LocalDate today = zones.today(userEmail);
        LocalDate from = ToolArgs.date(ToolArgs.text(args, "from"), today.withDayOfMonth(1));
        LocalDate to = ToolArgs.date(ToolArgs.text(args, "to"), today);

        UnbilledPreview preview = invoices.preview(userEmail, ToolArgs.text(args, "client"), from, to);
        if (preview.groups().isEmpty()) {
            return ToolResult.text("Nothing unbilled between " + from + " and " + to + ".");
        }

        StringBuilder sb = new StringBuilder("Unbilled between " + from + " and " + to + ":\n");
        for (UnbilledGroup group : preview.groups()) {
            sb.append("- ").append(group.projectName()).append(": ").append(group.hours()).append("h");
            if (group.rate() != null) sb.append(" at ").append(group.rate()).append("/h = ").append(group.amount());
            else sb.append(" (no rate set)");
            sb.append("\n");
        }
        sb.append("Total ").append(preview.totalHours()).append("h, ").append(preview.totalAmount()).append(".");
        for (String warning : preview.warnings()) {
            sb.append("\nWarning: ").append(warning);
        }
        return ToolResult.text(sb.toString());
    }
}
