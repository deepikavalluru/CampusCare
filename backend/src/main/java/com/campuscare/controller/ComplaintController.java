package com.campuscare.controller;

import com.campuscare.dto.request.CreateComplaintRequest;
import com.campuscare.dto.response.ComplaintHistoryResponse;
import com.campuscare.dto.response.ComplaintResponse;
import com.campuscare.security.UserPrincipal;
import com.campuscare.service.ComplaintService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
public class ComplaintController {

    private final ComplaintService complaintService;

    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @PostMapping
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ComplaintResponse> createComplaint(
            @Valid @RequestBody CreateComplaintRequest request,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {

        ComplaintResponse response = complaintService.createComplaint(
                request,
                userPrincipal.getUser()
        );

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/my")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<List<ComplaintResponse>> getMyComplaints(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {

        List<ComplaintResponse> complaints =
                complaintService.getMyComplaints(userPrincipal.getUser());

        return ResponseEntity.ok(complaints);
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ComplaintResponse> getComplaintById(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {

        ComplaintResponse response = complaintService.getComplaintById(
                id,
                userPrincipal.getUser()
        );

        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}/history")
    @PreAuthorize("hasAnyRole('STUDENT', 'ADMIN', 'STAFF')")
    public ResponseEntity<List<ComplaintHistoryResponse>> getComplaintHistory(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {

        List<ComplaintHistoryResponse> history =
                complaintService.getComplaintHistory(
                        id,
                        userPrincipal.getUser()
                );

        return ResponseEntity.ok(history);
    }
}