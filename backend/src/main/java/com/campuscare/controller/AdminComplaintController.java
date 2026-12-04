package com.campuscare.controller;

import com.campuscare.dto.request.AssignComplaintRequest;
import com.campuscare.dto.request.UpdatePriorityRequest;
import com.campuscare.dto.response.ComplaintResponse;
import com.campuscare.enums.Category;
import com.campuscare.enums.ComplaintStatus;
import com.campuscare.enums.Priority;
import com.campuscare.security.UserPrincipal;
import com.campuscare.service.ComplaintService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/complaints")
@PreAuthorize("hasRole('ADMIN')")
public class AdminComplaintController {

    private final ComplaintService complaintService;

    public AdminComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @GetMapping
    public ResponseEntity<List<ComplaintResponse>> getAllComplaints(
            @RequestParam(required = false) ComplaintStatus status,
            @RequestParam(required = false) Priority priority,
            @RequestParam(required = false) Category category) {

        List<ComplaintResponse> complaints =
                complaintService.getAllComplaints(
                        status,
                        priority,
                        category
                );

        return ResponseEntity.ok(complaints);
    }

    @GetMapping("/{id}")
    public ResponseEntity<ComplaintResponse> getComplaintDetails(
            @PathVariable Long id) {

        ComplaintResponse response =
                complaintService.getComplaintDetails(id);

        return ResponseEntity.ok(response);
    }

    @PatchMapping("/{id}/priority")
    public ResponseEntity<ComplaintResponse> updatePriority(
            @PathVariable Long id,
            @Valid @RequestBody UpdatePriorityRequest request) {

        ComplaintResponse response = complaintService.updatePriority(
                id,
                request.getPriority()
        );

        return ResponseEntity.ok(response);
    }

    @PostMapping("/{id}/assign")
    public ResponseEntity<ComplaintResponse> assignComplaint(
            @PathVariable Long id,
            @Valid @RequestBody AssignComplaintRequest request,
            @AuthenticationPrincipal UserPrincipal userPrincipal) {

        ComplaintResponse response = complaintService.assignComplaint(
                id,
                request.getStaffId(),
                userPrincipal.getUser()
        );

        return ResponseEntity.ok(response);
    }
}