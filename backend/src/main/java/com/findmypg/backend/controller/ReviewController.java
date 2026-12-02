package com.findmypg.backend.controller;

import com.findmypg.backend.model.Review;
import com.findmypg.backend.model.PGProperty;
import com.findmypg.backend.repository.ReviewRepository;
import com.findmypg.backend.repository.PGPropertyRepository;
import com.findmypg.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/reviews")
@CrossOrigin(origins = "*")
public class ReviewController {

    @Autowired
    private ReviewRepository reviewRepository;

    @Autowired
    private PGPropertyRepository pgPropertyRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping
    public List<Review> getAllReviews(@RequestParam(required = false) Long pgId, @RequestParam(required = false) Long userId) {
        if (pgId != null) {
            return reviewRepository.findByPgId(pgId);
        }
        if (userId != null) {
            return reviewRepository.findByUserId(userId);
        }
        return reviewRepository.findAll();
    }

    @PostMapping
    public Review createReview(@RequestBody Review review) {
        if (review.getPg() != null && review.getPg().getId() != null) {
            pgPropertyRepository.findById(review.getPg().getId()).ifPresent(review::setPg);
        }
        if (review.getUser() != null && review.getUser().getId() != null) {
            userRepository.findById(review.getUser().getId()).ifPresent(review::setUser);
        }
        Review saved = reviewRepository.save(review);
        if (saved.getPg() != null && saved.getPg().getId() != null) {
            updatePgRatingAndCount(saved.getPg().getId());
        }
        return saved;
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReview(@PathVariable Long id) {
        return reviewRepository.findById(id).map(review -> {
            Long pgId = review.getPg() != null ? review.getPg().getId() : null;
            reviewRepository.delete(review);
            if (pgId != null) {
                updatePgRatingAndCount(pgId);
            }
            return ResponseEntity.ok().<Void>build();
        }).orElse(ResponseEntity.notFound().build());
    }

    private void updatePgRatingAndCount(Long pgId) {
        pgPropertyRepository.findById(pgId).ifPresent(pg -> {
            List<Review> pgReviews = reviewRepository.findByPgId(pgId);
            pg.setReviewsCount(pgReviews.size());
            if (!pgReviews.isEmpty()) {
                double avg = pgReviews.stream().mapToInt(r -> r.getRating() != null ? r.getRating() : 5).average().orElse(5.0);
                pg.setRating(Math.round(avg * 10.0) / 10.0);
            } else {
                pg.setRating(0.0);
            }
            pgPropertyRepository.save(pg);
        });
    }
}
