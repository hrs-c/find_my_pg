package com.findmypg.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import org.hibernate.annotations.CreationTimestamp;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Data
@Entity
@Table(name = "payments")
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String paymentReference; // e.g., PAY-8801

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "booking_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Booking booking;

    private Double amount;
    private String type; // Rent + Security Deposit, Rent
    
    @CreationTimestamp
    private LocalDate date;
    
    private String method; // UPI / GPay, Card, Net Banking
    private String status; // Success, Pending, Failed
    private String invoiceUrl;
}
