package com.campuscare.repository;

import com.campuscare.entity.Complaint;
import org.springframework.data.jpa.repository.JpaRepository;

import com.campuscare.enums.Category;
import com.campuscare.enums.ComplaintStatus;
import com.campuscare.enums.Priority;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    List<Complaint> findByStudent_IdOrderByCreatedAtDesc(Long studentId);

    List<Complaint> findByAssignedStaff_IdOrderByCreatedAtDesc(Long staffId);

    List<Complaint> findAllByOrderByCreatedAtDesc();

    @Query("""
        SELECT c FROM Complaint c
        WHERE (:status IS NULL OR c.status = :status)
        AND (:priority IS NULL OR c.priority = :priority)
        AND (:category IS NULL OR c.category = :category)
        ORDER BY c.createdAt DESC
        """)
    List<Complaint> findAllWithFilters(
            @Param("status") ComplaintStatus status,
            @Param("priority") Priority priority,
            @Param("category") Category category
    );

    long countByStatus(ComplaintStatus status);
}