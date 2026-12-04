package com.campuscare.controller;

import com.campuscare.dto.response.RegisterResponse;
import com.campuscare.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/staff")
@PreAuthorize("hasRole('ADMIN')")
public class AdminStaffController {

    private final AuthService authService;

    public AdminStaffController(AuthService authService) {
        this.authService = authService;
    }

    @GetMapping
    public ResponseEntity<List<RegisterResponse>> getAllStaff() {
        return ResponseEntity.ok(authService.getAllStaff());
    }
}