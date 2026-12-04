package com.campuscare.service;

import com.campuscare.entity.Complaint;
import com.campuscare.entity.User;
import com.campuscare.enums.ComplaintStatus;
import com.campuscare.enums.Priority;
import com.campuscare.enums.Role;
import com.campuscare.repository.ComplaintHistoryRepository;
import com.campuscare.repository.ComplaintRepository;
import com.campuscare.repository.UserRepository;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ComplaintServiceTest {

    @Mock
    private ComplaintRepository complaintRepository;

    @Mock
    private ComplaintHistoryRepository complaintHistoryRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private ComplaintService complaintService;

    private Complaint complaint;
    private User admin;
    private User staff;

    @BeforeEach
    void setUp() {
        complaint = new Complaint();
        complaint.setId(1L);
        complaint.setStatus(ComplaintStatus.RESOLVED);

        admin = new User();
        admin.setId(1L);
        admin.setName("Admin");
        admin.setRole(Role.ADMIN);

        staff = new User();
        staff.setId(2L);
        staff.setName("Staff");
        staff.setRole(Role.STAFF);
    }

    @Test
    void updatePriority_ShouldRejectResolvedComplaint() {

        when(complaintRepository.findById(1L))
                .thenReturn(Optional.of(complaint));

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> complaintService.updatePriority(1L, Priority.HIGH)
        );

        assertEquals(HttpStatus.BAD_REQUEST, exception.getStatusCode());

        verify(complaintRepository, never()).save(any());
        verifyNoInteractions(complaintHistoryRepository);
    }

    @Test
    void assignComplaint_ShouldRejectResolvedComplaint() {

        when(complaintRepository.findById(1L))
                .thenReturn(Optional.of(complaint));

        when(userRepository.findById(2L))
                .thenReturn(Optional.of(staff));

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> complaintService.assignComplaint(1L, 2L, admin)
        );

        assertEquals(HttpStatus.BAD_REQUEST, exception.getStatusCode());

        verify(complaintRepository, never()).save(any());
        verifyNoInteractions(complaintHistoryRepository);
    }

    @Test
    void updateStatus_ShouldRejectInvalidTransitionFromAssigned() {

        complaint.setStatus(ComplaintStatus.ASSIGNED);
        complaint.setAssignedStaff(staff);

        when(complaintRepository.findById(1L))
                .thenReturn(Optional.of(complaint));

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> complaintService.updateComplaintStatus(
                        1L,
                        ComplaintStatus.RESOLVED,
                        "Trying to skip IN_PROGRESS",
                        staff
                )
        );

        assertEquals(HttpStatus.BAD_REQUEST, exception.getStatusCode());

        verify(complaintRepository, never()).save(any());
    }

    @Test
    void updateStatus_ShouldRejectChangesToResolvedComplaint() {

        complaint.setStatus(ComplaintStatus.RESOLVED);
        complaint.setAssignedStaff(staff);

        when(complaintRepository.findById(1L))
                .thenReturn(Optional.of(complaint));

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> complaintService.updateComplaintStatus(
                        1L,
                        ComplaintStatus.IN_PROGRESS,
                        "Trying to reopen",
                        staff
                )
        );

        assertEquals(HttpStatus.BAD_REQUEST, exception.getStatusCode());

        verify(complaintRepository, never()).save(any());
    }

    @Test
    void getComplaintById_ShouldRejectAnotherStudentsComplaint() {

        User student = new User();
        student.setId(3L);
        student.setRole(Role.STUDENT);

        User anotherStudent = new User();
        anotherStudent.setId(4L);

        complaint.setStudent(anotherStudent);

        when(complaintRepository.findById(1L))
                .thenReturn(Optional.of(complaint));

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> complaintService.getComplaintById(1L, student)
        );

        assertEquals(HttpStatus.NOT_FOUND, exception.getStatusCode());
    }

    @Test
    void getAssignedComplaintDetails_ShouldRejectUnassignedComplaint() {

        complaint.setAssignedStaff(null);

        when(complaintRepository.findById(1L))
                .thenReturn(Optional.of(complaint));

        ResponseStatusException exception = assertThrows(
                ResponseStatusException.class,
                () -> complaintService.getAssignedComplaintDetails(1L, staff)
        );

        assertEquals(HttpStatus.NOT_FOUND, exception.getStatusCode());
    }
}
