package com.findmypg.backend.repository;

import com.findmypg.backend.model.PGProperty;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PGPropertyRepository extends JpaRepository<PGProperty, Long> {
    List<PGProperty> findByCityIgnoreCase(String city);
    List<PGProperty> findByGenderIgnoreCase(String gender);
    List<PGProperty> findByOwnerId(Long ownerId);
    List<PGProperty> findByApprovalStatus(String approvalStatus);
    List<PGProperty> findByCityIgnoreCaseAndApprovalStatus(String city, String approvalStatus);
    List<PGProperty> findByGenderIgnoreCaseAndApprovalStatus(String gender, String approvalStatus);
}
