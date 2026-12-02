package com.findmypg.backend.controller;

import com.findmypg.backend.model.User;
import com.findmypg.backend.model.Booking;
import com.findmypg.backend.model.Payment;
import com.findmypg.backend.model.Review;
import com.findmypg.backend.model.PGProperty;
import com.findmypg.backend.repository.UserRepository;
import com.findmypg.backend.repository.BookingRepository;
import com.findmypg.backend.repository.PaymentRepository;
import com.findmypg.backend.repository.ReviewRepository;
import com.findmypg.backend.repository.PGPropertyRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private PGPropertyRepository pgPropertyRepository;

    @GetMapping
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<User> getUserById(@PathVariable Long id) {
        return userRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public User createUser(@RequestBody User user) {
        return userRepository.save(user);
    }

    @PutMapping("/{id}")
    public ResponseEntity<User> updateUser(@PathVariable Long id, @RequestBody User userDetails) {
        return userRepository.findById(id).map(user -> {
            user.setName(userDetails.getName());
            user.setPhone(userDetails.getPhone());
            user.setAvatar(userDetails.getAvatar());
            user.setStatus(userDetails.getStatus());
            if (userDetails.getPassword() != null && !userDetails.getPassword().isBlank()) {
                user.setPassword(userDetails.getPassword());
            }
            return ResponseEntity.ok(userRepository.save(user));
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    @Transactional
    public ResponseEntity<Void> deleteUser(@PathVariable Long id) {
        return userRepository.findById(id).map(user -> {
            // 1. Clean up bookings where user is tenant
            List<Booking> userBookings = bookingRepository.findByUserId(id);
            for (Booking booking : userBookings) {
                List<Payment> payments = paymentRepository.findByBookingId(booking.getId());
                paymentRepository.deleteAll(payments);
            }
            bookingRepository.deleteAll(userBookings);

            // 2. Clean up reviews submitted by user
            List<Review> userReviews = reviewRepository.findByUserId(id);
            reviewRepository.deleteAll(userReviews);

            // 3. Clean up properties owned by user (if owner)
            List<PGProperty> ownerProperties = pgPropertyRepository.findByOwnerId(id);
            for (PGProperty property : ownerProperties) {
                List<Booking> pBookings = bookingRepository.findByPgId(property.getId());
                for (Booking booking : pBookings) {
                    List<Payment> payments = paymentRepository.findByBookingId(booking.getId());
                    paymentRepository.deleteAll(payments);
                }
                bookingRepository.deleteAll(pBookings);
                List<Review> pReviews = reviewRepository.findByPgId(property.getId());
                reviewRepository.deleteAll(pReviews);
                pgPropertyRepository.delete(property);
            }

            // 4. Delete user
            userRepository.delete(user);
            return ResponseEntity.ok().<Void>build();
        }).orElse(ResponseEntity.notFound().build());
    }
}
