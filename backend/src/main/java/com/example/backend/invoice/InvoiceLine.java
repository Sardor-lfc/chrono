package com.example.backend.invoice;

import jakarta.persistence.*;

@Entity
@Table(name = "client_invoice_lines", indexes = {
    @Index(name = "idx_invoice_line_invoice", columnList = "invoice_id")
})
public class InvoiceLine {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "invoice_id", nullable = false)
    private ClientInvoice invoice;

    @Column(name = "description", nullable = false)
    private String description;

    @Column(name = "project_name")
    private String projectName;

    @Column(name = "hours", nullable = false)
    private Double hours;

    @Column(name = "rate", nullable = false)
    private Double rate;

    @Column(name = "amount", nullable = false)
    private Double amount;

    @Column(name = "kind", length = 20)
    private String kind = "time";

    public InvoiceLine() {
    }

    public static InvoiceLine expense(String description, String projectName, double amount) {
        InvoiceLine line = new InvoiceLine(description, projectName, 0.0, 0.0);
        line.setAmount(Math.round(amount * 100.0) / 100.0);
        line.setKind("expense");
        return line;
    }

    public InvoiceLine(String description, String projectName, Double hours, Double rate) {
        this.description = description;
        this.projectName = projectName;
        this.hours = hours;
        this.rate = rate;
        this.amount = Math.round(hours * rate * 100.0) / 100.0;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public ClientInvoice getInvoice() {
        return invoice;
    }

    public void setInvoice(ClientInvoice invoice) {
        this.invoice = invoice;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public Double getHours() {
        return hours;
    }

    public void setHours(Double hours) {
        this.hours = hours;
    }

    public Double getRate() {
        return rate;
    }

    public void setRate(Double rate) {
        this.rate = rate;
    }

    public Double getAmount() {
        return amount;
    }

    public void setAmount(Double amount) {
        this.amount = amount;
    }

    public String getKind() {
        return kind == null ? "time" : kind;
    }

    public void setKind(String kind) {
        this.kind = kind;
    }
}
