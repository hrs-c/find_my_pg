package com.findmypg.backend.controller;

import com.findmypg.backend.model.Payment;
import com.findmypg.backend.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "*")
public class PaymentController {

    @Autowired
    private PaymentRepository paymentRepository;

    @GetMapping
    public List<Payment> getAllPayments(@RequestParam(required = false) Long bookingId, @RequestParam(required = false) Long userId) {
        if (bookingId != null) {
            return paymentRepository.findByBookingId(bookingId);
        }
        if (userId != null) {
            return paymentRepository.findByBookingUserId(userId);
        }
        return paymentRepository.findAll();
    }

    @PostMapping
    public Payment createPayment(@RequestBody Payment payment) {
        payment.setPaymentReference("PAY-" + UUID.randomUUID().toString().substring(0, 8).toUpperCase());
        return paymentRepository.save(payment);
    }
    
    @PutMapping("/{id}/status")
    public ResponseEntity<Payment> updatePaymentStatus(@PathVariable Long id, @RequestParam String status) {
        return paymentRepository.findById(id).map(payment -> {
            payment.setStatus(status);
            return ResponseEntity.ok(paymentRepository.save(payment));
        }).orElse(ResponseEntity.notFound().build());
    }
}
