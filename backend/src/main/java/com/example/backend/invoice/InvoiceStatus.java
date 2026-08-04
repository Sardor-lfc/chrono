package com.example.backend.invoice;

public enum InvoiceStatus {
    DRAFT,
    SENT,
    PAID,
    VOID;

    public static InvoiceStatus fromWire(String value) {
        if (value == null || value.isBlank()) return DRAFT;
        return InvoiceStatus.valueOf(value.trim().toUpperCase());
    }

    public String wire() {
        return name().toLowerCase();
    }
}
