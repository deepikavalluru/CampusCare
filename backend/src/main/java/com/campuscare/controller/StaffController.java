package com.campuscare.controller;

import com.campuscare.dto.request.CreateStaffRequest;
import com.campuscare.dto.response.RegisterResponse;
import com.campuscare.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/staff")
public class StaffController {

    private final AuthService authService;

    public StaffController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<RegisterResponse> createStaff(
            @Valid @RequestBody CreateStaffRequest request) {

        RegisterResponse response = authService.createStaff(request);

        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}