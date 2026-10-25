package com.example.backend.payment;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.backend.invoice.InvoiceService;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

@RestController
@RequestMapping("/api/public/stripe")
public class StripeWebhookController {

    private static final Logger log = LoggerFactory.getLogger(StripeWebhookController.class);

    private final StripeClient stripe;
    private final InvoiceService invoices;
    private final ObjectMapper mapper = new ObjectMapper();

    public StripeWebhookController(StripeClient stripe, InvoiceService invoices) {
        this.stripe = stripe;
        this.invoices = invoices;
    }

    @PostMapping("/webhook")
    public ResponseEntity<String> handle(@RequestBody String payload,
                                         @RequestHeader(value = "Stripe-Signature", required = false) String signature) {
        if (!stripe.isValidSignature(payload, signature)) {
            log.warn("Rejected Stripe webhook with a bad signature");
            return ResponseEntity.badRequest().body("bad signature");
        }

        try {
            JsonNode event = mapper.readTree(payload);
            JsonNode session = event.path("data").path("object");

            if ("checkout.session.completed".equals(event.path("type").asText())
                    && "paid".equals(session.path("payment_status").asText())) {
                String invoiceId = session.path("metadata").path("invoice_id").asText();
                if (!invoiceId.isBlank()) {
                    invoices.markPaidFromStripe(Long.parseLong(invoiceId), session.path("id").asText());
                }
            }
        } catch (Exception err) {
            log.error("Could not process Stripe webhook", err);
            return ResponseEntity.internalServerError().body("error");
        }

        return ResponseEntity.ok("ok");
    }
}
