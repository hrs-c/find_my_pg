package com.findmypg.backend.controller;

import com.findmypg.backend.model.Booking;
import com.findmypg.backend.repository.BookingRepository;
import com.findmypg.backend.repository.PGPropertyRepository;
import com.findmypg.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private PGPropertyRepository pgPropertyRepository;

    @Autowired
    private UserRepository userRepository;

    private void enrichOwnerContactIfApproved(Booking booking) {
        if (booking != null && "Approved".equalsIgnoreCase(booking.getStatus())) {
            if (booking.getPg() != null && booking.getPg().getOwner() != null) {
                booking.setOwnerPhone(booking.getPg().getOwner().getPhone());
                booking.setOwnerEmail(booking.getPg().getOwner().getEmail());
            }
        }
    }

    @GetMapping
    public List<Booking> getAllBookings(@RequestParam(required = false) Long userId, @RequestParam(required = false) Long pgId) {
        List<Booking> bookings;
        if (userId != null) {
            bookings = bookingRepository.findByUserId(userId);
        } else if (pgId != null) {
            bookings = bookingRepository.findByPgId(pgId);
        } else {
            bookings = bookingRepository.findAll();
        }
        bookings.forEach(this::enrichOwnerContactIfApproved);
        return bookings;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Booking> getBookingById(@PathVariable Long id) {
        return bookingRepository.findById(id)
                .map(b -> {
                    enrichOwnerContactIfApproved(b);
                    return ResponseEntity.ok(b);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> createBooking(@RequestBody Booking booking) {
        Long pgId = booking.getPg() != null ? booking.getPg().getId() : null;
        Long userId = booking.getUser() != null ? booking.getUser().getId() : null;

        if (userId != null && pgId != null) {
            List<Booking> userBookings = bookingRepository.findByUserId(userId);
            boolean alreadyActive = userBookings.stream().anyMatch(b -> 
                b.getPg() != null && pgId.equals(b.getPg().getId()) &&
                ("Pending".equalsIgnoreCase(b.getStatus()) || "Approved".equalsIgnoreCase(b.getStatus()))
            );
            if (alreadyActive) {
                return ResponseEntity.badRequest().body(java.util.Collections.singletonMap("message", "You already have an active booking request for this PG property."));
            }
        }

        booking.setBookingReference("BK-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        if (booking.getStatus() == null) {
            booking.setStatus("Pending");
        }
        if (booking.getPg() != null && booking.getPg().getId() != null) {
            pgPropertyRepository.findById(booking.getPg().getId()).ifPresent(booking::setPg);
        }
        if (booking.getUser() != null && booking.getUser().getId() != null) {
            userRepository.findById(booking.getUser().getId()).ifPresent(booking::setUser);
        }
        Booking saved = bookingRepository.save(booking);
        enrichOwnerContactIfApproved(saved);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Booking> updateBookingStatus(@PathVariable Long id, @RequestParam String status) {
        return bookingRepository.findById(id).map(booking -> {
            booking.setStatus(status);
            Booking saved = bookingRepository.save(booking);
            enrichOwnerContactIfApproved(saved);
            return ResponseEntity.ok(saved);
        }).orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}/payment")
    public ResponseEntity<Booking> updateBookingPaymentStatus(@PathVariable Long id, @RequestParam String status) {
        return bookingRepository.findById(id).map(booking -> {
            booking.setPaymentStatus(status);
            Booking saved = bookingRepository.save(booking);
            enrichOwnerContactIfApproved(saved);
            return ResponseEntity.ok(saved);
        }).orElse(ResponseEntity.notFound().build());
    }
}
