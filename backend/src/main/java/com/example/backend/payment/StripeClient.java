package com.example.backend.payment;

import java.net.URI;
import java.net.URLEncoder;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayList;
import java.util.HexFormat;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

@Component
public class StripeClient {

    private static final String CHECKOUT_URL = "https://api.stripe.com/v1/checkout/sessions";
    private static final long SIGNATURE_TOLERANCE_SECONDS = 300;

    private final HttpClient http = HttpClient.newBuilder().connectTimeout(Duration.ofSeconds(10)).build();
    private final ObjectMapper mapper = new ObjectMapper();
    private final String secretKey;
    private final String webhookSecret;
    private final String currency;

    public record CheckoutSession(String id, String url) {
    }

    public StripeClient(@Value("${stripe.secret-key:}") String secretKey,
                        @Value("${stripe.webhook-secret:}") String webhookSecret,
                        @Value("${stripe.currency:usd}") String currency) {
        this.secretKey = secretKey;
        this.webhookSecret = webhookSecret;
        this.currency = currency;
    }

    public boolean isConfigured() {
        return secretKey != null && !secretKey.isBlank();
    }

    public CheckoutSession createCheckout(Long invoiceId, String title, double amount, String successUrl, String cancelUrl) {
        if (!isConfigured()) {
            throw new IllegalStateException("STRIPE_SECRET_KEY is not configured");
        }

        Map<String, String> form = new LinkedHashMap<>();
        form.put("mode", "payment");
        form.put("success_url", successUrl);
        form.put("cancel_url", cancelUrl);
        form.put("client_reference_id", String.valueOf(invoiceId));
        form.put("metadata[invoice_id]", String.valueOf(invoiceId));
        form.put("line_items[0][quantity]", "1");
        form.put("line_items[0][price_data][currency]", currency);
        form.put("line_items[0][price_data][unit_amount]", String.valueOf(Math.round(amount * 100)));
        form.put("line_items[0][price_data][product_data][name]", title);

        String body = form.entrySet().stream()
                .map(e -> encode(e.getKey()) + "=" + encode(e.getValue()))
                .collect(Collectors.joining("&"));

        try {
            HttpRequest req = HttpRequest.newBuilder()
                    .uri(URI.create(CHECKOUT_URL))
                    .header("Authorization", "Bearer " + secretKey)
                    .header("Content-Type", "application/x-www-form-urlencoded")
                    .timeout(Duration.ofSeconds(20))
                    .POST(HttpRequest.BodyPublishers.ofString(body))
                    .build();

            HttpResponse<String> resp = http.send(req, HttpResponse.BodyHandlers.ofString());
            if (resp.statusCode() != 200) {
                throw new RuntimeException("Stripe returned " + resp.statusCode() + ": " + resp.body());
            }
            JsonNode json = mapper.readTree(resp.body());
            return new CheckoutSession(json.path("id").asText(), json.path("url").asText());
        } catch (RuntimeException err) {
            throw err;
        } catch (Exception err) {
            throw new RuntimeException("Stripe request failed", err);
        }
    }

    public boolean isValidSignature(String payload, String header) {
        if (webhookSecret == null || webhookSecret.isBlank() || header == null) {
            return false;
        }

        String timestamp = null;
        List<String> signatures = new ArrayList<>();
        for (String part : header.split(",")) {
            String[] pair = part.trim().split("=", 2);
            if (pair.length != 2) continue;
            if (pair[0].equals("t")) timestamp = pair[1];
            if (pair[0].equals("v1")) signatures.add(pair[1]);
        }
        if (timestamp == null || signatures.isEmpty()) {
            return false;
        }

        try {
            long age = Instant.now().getEpochSecond() - Long.parseLong(timestamp);
            if (Math.abs(age) > SIGNATURE_TOLERANCE_SECONDS) {
                return false;
            }

            Mac mac = Mac.getInstance("HmacSHA256");
            mac.init(new SecretKeySpec(webhookSecret.getBytes(StandardCharsets.UTF_8), "HmacSHA256"));
            byte[] expected = mac.doFinal((timestamp + "." + payload).getBytes(StandardCharsets.UTF_8));

            for (String signature : signatures) {
                if (MessageDigest.isEqual(expected, HexFormat.of().parseHex(signature))) {
                    return true;
                }
            }
            return false;
        } catch (Exception err) {
            return false;
        }
    }

    private static String encode(String value) {
        return URLEncoder.encode(value, StandardCharsets.UTF_8);
    }
}
