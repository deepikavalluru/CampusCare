package com.campuscare.controller;

import com.campuscare.dto.request.UpdateComplaintStatusRequest;
import com.campuscare.dto.response.ComplaintResponse;
import com.campuscare.security.UserPrincipal;
import com.campuscare.service.ComplaintService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/staff/complaints")
@PreAuthorize("hasRole('STAFF')")
public class StaffComplaintController {

    private final ComplaintService complaintService;

    public StaffComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @GetMapping
    public ResponseEntity<List<ComplaintResponse>> getAssignedComplaints(
            @AuthenticationPrincipal UserPrincipal userPrincipal) {

        List<ComplaintResponse> complaints =
                complaintService.getAssignedComplaints(
                        userPrincipal.getUser()
                );

        return ResponseEntity.ok(complaints);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ComplaintResponse> getAssignedComplaintDetails(
            @PathVariable Long id,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {

        ComplaintResponse response =
                complaintService.getAssignedComplaintDetails(
                        id,
                        userPrincipal.getUser()
                );

        return ResponseEntity.ok(response);
    }

    @PatchMapping("/{id}/status")
    public ResponseEntity<ComplaintResponse> updateComplaintStatus(
            @PathVariable Long id,
            @Valid @RequestBody UpdateComplaintStatusRequest request,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {

        ComplaintResponse response =
                complaintService.updateComplaintStatus(
                        id,
                        request.getStatus(),
                        request.getRemarks(),
                        userPrincipal.getUser()
                );

        return ResponseEntity.ok(response);
    }
}