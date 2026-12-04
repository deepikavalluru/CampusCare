package com.campuscare.dto.response;

import com.campuscare.enums.Category;
import com.campuscare.enums.Priority;
import com.campuscare.enums.ComplaintStatus;

import java.time.LocalDateTime;

public class ComplaintResponse {

    private Long id;
    private String title;
    private String description;
    private Category category;
    private String building;
    private String room;
    private Priority priority;
    private ComplaintStatus status;
    private Long studentId;
    private String studentName;
    private Long assignedStaffId;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public ComplaintResponse(
            Long id,
            String title,
            String description,
            Category category,
            String building,
            String room,
            Priority priority,
            ComplaintStatus status,
            Long studentId,
            String studentName,
            Long assignedStaffId,
            LocalDateTime createdAt,
            LocalDateTime updatedAt) {

        this.id = id;
        this.title = title;
        this.description = description;
        this.category = category;
        this.building = building;
        this.room = room;
        this.priority = priority;
        this.status = status;
        this.studentId = studentId;
        this.studentName = studentName;
        this.assignedStaffId = assignedStaffId;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getDescription() {
        return description;
    }

    public Category getCategory() {
        return category;
    }

    public String getBuilding() {
        return building;
    }

    public String getRoom() {
        return room;
    }

    public Priority getPriority() {
        return priority;
    }

    public ComplaintStatus getStatus() {
        return status;
    }

    public Long getStudentId() {
        return studentId;
    }

    public String getStudentName() {
        return studentName;
    }

    public Long getAssignedStaffId() {
        return assignedStaffId;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }
}