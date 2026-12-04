package com.campuscare.controller;

import com.campuscare.dto.response.DashboardResponse;
import com.campuscare.service.ComplaintService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/dashboard")
@PreAuthorize("hasRole('ADMIN')")
public class AdminDashboardController {

    private final ComplaintService complaintService;

    public AdminDashboardController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @GetMapping
    public ResponseEntity<DashboardResponse> getDashboardStatistics() {
        return ResponseEntity.ok(
                complaintService.getDashboardStatistics()
        );
    }
}