package com.campuscare.dto.request;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class AssignComplaintRequest {

    @NotNull(message = "Staff ID is required")
    @Positive(message = "Staff ID must be positive")
    private Long staffId;

    public Long getStaffId() {
        return staffId;
    }

    public void setStaffId(Long staffId) {
        this.staffId = staffId;
    }
}