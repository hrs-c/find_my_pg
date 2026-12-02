package com.findmypg.backend.repository;

import com.findmypg.backend.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {
    List<Review> findByPgId(Long pgId);
    List<Review> findByUserId(Long userId);
}
