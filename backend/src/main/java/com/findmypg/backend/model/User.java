package com.findmypg.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    
    @Column(unique = true, nullable = false)
    private String email;
    
    private String password;
    
    private String role; // USER, OWNER, ADMIN
    
    private String phone;
    
    private String avatar;
    
    @CreationTimestamp
    private LocalDate joinedDate;
    
    private String status; // Active, Verified
    
    private Integer propertiesCount; // Only for owners
}
