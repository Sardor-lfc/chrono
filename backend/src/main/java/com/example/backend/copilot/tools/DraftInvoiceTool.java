package com.example.backend.copilot.tools;

import com.example.backend.exception.ConflictException;
import com.example.backend.invoice.ClientInvoice;
import com.example.backend.invoice.InvoiceDTOs.GenerateRequest;
import com.example.backend.invoice.InvoiceService;
import com.fasterxml.jackson.databind.JsonNode;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

import static com.example.backend.copilot.tools.ToolSpec.prop;

@Component
public class DraftInvoiceTool implements CopilotTool {

    private final InvoiceService invoices;

    public DraftInvoiceTool(InvoiceService invoices) {
        this.invoices = invoices;
    }

    @Override
    public String name() {
        return "draft_invoice";
    }

    @Override
    public Map<String, Object> spec() {
        return ToolSpec.function(name(),
                "Raise a draft invoice for a client from their unbilled hours. Always show the user unbilled_hours and get their confirmation first.",
                Map.of(
                    "client", prop("string", "Client to bill."),
                    "from", prop("string", "Start of the period, YYYY-MM-DD."),
                    "to", prop("string", "End of the period, YYYY-MM-DD."),
                    "notes", prop("string", "Optional note to put on the invoice.")
                ), List.of("client", "from", "to"));
    }

    @Override
    public ToolResult run(JsonNode args, String userEmail) {
        GenerateRequest request = new GenerateRequest();
        request.setClientName(ToolArgs.text(args, "client"));
        request.setFrom(ToolArgs.text(args, "from"));
        request.setTo(ToolArgs.text(args, "to"));
        request.setNotes(ToolArgs.text(args, "notes"));

        if (request.getClientName() == null || request.getFrom() == null || request.getTo() == null) {
            return ToolResult.text("Need a client and a from/to date range to draft an invoice.");
        }

        try {
            ClientInvoice saved = invoices.generate(request, userEmail);
            String summary = "Drafted invoice " + saved.getNumber() + " for " + saved.getClientName()
                    + ": " + saved.getTotalHours() + "h, " + saved.getAmount() + ".";
            return ToolResult.done(name(), summary, saved.getId());
        } catch (ConflictException | IllegalArgumentException err) {
            return ToolResult.text("Could not draft that invoice: " + err.getMessage());
        }
    }
}
