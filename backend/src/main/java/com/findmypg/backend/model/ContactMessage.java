package com.findmypg.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDate;

@Data
@Entity
@Table(name = "contact_messages")
public class ContactMessage {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true)
    private String messageReference; // e.g., MSG-301

    private String name;
    private String email;
    private String phone;
    private String subject;
    
    @Column(columnDefinition = "TEXT")
    private String message;
    
    @CreationTimestamp
    private LocalDate date;
    
    private String status; // Unread, Read, Responded
}
