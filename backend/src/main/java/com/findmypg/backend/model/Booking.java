package com.findmypg.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.time.LocalDate;

@Data
@Entity
@Table(name = "bookings")
public class Booking {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(unique = true)
    private String bookingReference; // e.g., BK-9901

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "pg_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "bookings", "reviews", "roomTypes", "images", "amenities"})
    private PGProperty pg;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "user_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "password"})
    private User user;

    private String roomType;
    private Double monthlyRent;
    private Double deposit;
    
    private LocalDate moveInDate;
    
    private String status; // Pending, Approved, Rejected
    
    @CreationTimestamp
    private LocalDate bookingDate;
    
    private String paymentStatus; // Pending, Paid
    
    @Transient
    private String ownerPhone;
    
    @Transient
    private String ownerEmail;
}
