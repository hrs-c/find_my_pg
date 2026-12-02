package com.findmypg.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import java.util.List;

@Data
@Entity
@Table(name = "pg_properties")
public class PGProperty {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String tagline;
    private String city;
    private String area;
    private String address;
    private String gender; // Boys, Girls, Unisex
    private Double price;
    private Double deposit;
    
    private Double rating;
    private Integer reviewsCount;
    
    private Boolean isVerified;
    private Boolean isFeatured;
    private Integer availableBeds;
    
    @ElementCollection
    @CollectionTable(name = "pg_images", joinColumns = @JoinColumn(name = "pg_id"))
    @Column(name = "image_url")
    private List<String> images;
    
    private String videoUrl;
    
    @ElementCollection
    @CollectionTable(name = "pg_amenities", joinColumns = @JoinColumn(name = "pg_id"))
    @Column(name = "amenity")
    private List<String> amenities;
    
    @ElementCollection
    @CollectionTable(name = "pg_room_types", joinColumns = @JoinColumn(name = "pg_id"))
    private List<RoomType> roomTypes;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "owner_id")
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler", "password", "phone", "email"})
    private User owner;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "approval_status")
    private String approvalStatus = "PENDING"; // PENDING, APPROVED, REJECTED

    @Column(name = "admin_note", columnDefinition = "TEXT")
    private String adminNote;
}
