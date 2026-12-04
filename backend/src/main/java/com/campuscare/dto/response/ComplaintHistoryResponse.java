package com.campuscare.dto.response;

import com.campuscare.enums.ComplaintStatus;
import java.time.LocalDateTime;

public class ComplaintHistoryResponse {

    private Long id;
    private ComplaintStatus oldStatus;
    private ComplaintStatus newStatus;
    private Long changedById;
    private String changedByName;
    private String remarks;
    private LocalDateTime createdAt;

    public ComplaintHistoryResponse(
            Long id,
            ComplaintStatus oldStatus,
            ComplaintStatus newStatus,
            Long changedById,
            String changedByName,
            String remarks,
            LocalDateTime createdAt) {

        this.id = id;
        this.oldStatus = oldStatus;
        this.newStatus = newStatus;
        this.changedById = changedById;
        this.changedByName = changedByName;
        this.remarks = remarks;
        this.createdAt = createdAt;
    }

    public Long getId() {
        return id;
    }

    public ComplaintStatus getOldStatus() {
        return oldStatus;
    }

    public ComplaintStatus getNewStatus() {
        return newStatus;
    }

    public Long getChangedById() {
        return changedById;
    }

    public String getChangedByName() {
        return changedByName;
    }

    public String getRemarks() {
        return remarks;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}