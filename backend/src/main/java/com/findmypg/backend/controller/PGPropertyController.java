package com.findmypg.backend.controller;

import com.findmypg.backend.model.PGProperty;
import com.findmypg.backend.model.Booking;
import com.findmypg.backend.model.Payment;
import com.findmypg.backend.model.Review;
import com.findmypg.backend.repository.PGPropertyRepository;
import com.findmypg.backend.repository.BookingRepository;
import com.findmypg.backend.repository.PaymentRepository;
import com.findmypg.backend.repository.ReviewRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pgs")
@CrossOrigin(origins = "*")
public class PGPropertyController {

    @Autowired
    private PGPropertyRepository pgPropertyRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private ReviewRepository reviewRepository;

    @GetMapping
    public List<PGProperty> getAllProperties(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String gender,
            @RequestParam(required = false) Long ownerId,
            @RequestParam(required = false, defaultValue = "false") boolean all) {
        
        if (ownerId != null) {
            return pgPropertyRepository.findByOwnerId(ownerId); // Owners see all their own listings (Pending/Approved/Rejected)
        } 
        
        if (all) {
            // Admins can request to see all listings regardless of status
            return pgPropertyRepository.findAll();
        }

        // Public users only see APPROVED listings
        if (city != null) {
            return pgPropertyRepository.findByCityIgnoreCaseAndApprovalStatus(city, "APPROVED");
        } else if (gender != null) {
            return pgPropertyRepository.findByGenderIgnoreCaseAndApprovalStatus(gender, "APPROVED");
        }
        return pgPropertyRepository.findByApprovalStatus("APPROVED");
    }

    @GetMapping("/{id}")
    public ResponseEntity<PGProperty> getPropertyById(@PathVariable Long id) {
        return pgPropertyRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public PGProperty createProperty(@RequestBody PGProperty property) {
        return pgPropertyRepository.save(property);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PGProperty> updateProperty(@PathVariable Long id, @RequestBody PGProperty propertyDetails) {
        return pgPropertyRepository.findById(id).map(property -> {
            property.setName(propertyDetails.getName());
            property.setTagline(propertyDetails.getTagline());
            property.setPrice(propertyDetails.getPrice());
            property.setAvailableBeds(propertyDetails.getAvailableBeds());
            property.setAmenities(propertyDetails.getAmenities());
            property.setImages(propertyDetails.getImages());
            // If an owner edits a property, reset it to PENDING for admin review
            property.setApprovalStatus("PENDING");
            property.setAdminNote(null);
            return ResponseEntity.ok(pgPropertyRepository.save(property));
        }).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<PGProperty> updatePropertyStatus(@PathVariable Long id, @RequestBody java.util.Map<String, String> statusUpdate) {
        return pgPropertyRepository.findById(id).map(property -> {
            property.setApprovalStatus(statusUpdate.get("status"));
            if (statusUpdate.containsKey("adminNote")) {
                property.setAdminNote(statusUpdate.get("adminNote"));
            }
            return ResponseEntity.ok(pgPropertyRepository.save(property));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<Void> deleteProperty(@PathVariable Long id) {
        return pgPropertyRepository.findById(id).map(property -> {
            // 1. Delete all payments associated with bookings of this property
            List<Booking> bookings = bookingRepository.findByPgId(id);
            for (Booking booking : bookings) {
                List<Payment> payments = paymentRepository.findByBookingId(booking.getId());
                paymentRepository.deleteAll(payments);
            }
            // 2. Delete bookings
            bookingRepository.deleteAll(bookings);
            // 3. Delete reviews
            List<Review> reviews = reviewRepository.findByPgId(id);
            reviewRepository.deleteAll(reviews);
            // 4. Delete property
            pgPropertyRepository.delete(property);
            return ResponseEntity.ok().<Void>build();
        }).orElse(ResponseEntity.notFound().build());
    }
}
