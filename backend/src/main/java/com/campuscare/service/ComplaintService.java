package com.campuscare.service;

import com.campuscare.dto.request.CreateComplaintRequest;
import com.campuscare.dto.response.ComplaintHistoryResponse;
import com.campuscare.dto.response.ComplaintResponse;
import com.campuscare.dto.response.DashboardResponse;
import com.campuscare.entity.Complaint;
import com.campuscare.entity.ComplaintHistory;
import com.campuscare.entity.User;
import com.campuscare.enums.ComplaintStatus;
import com.campuscare.enums.Priority;
import com.campuscare.enums.Role;
import com.campuscare.repository.ComplaintHistoryRepository;
import com.campuscare.repository.ComplaintRepository;
import com.campuscare.enums.Category;
import com.campuscare.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final ComplaintHistoryRepository complaintHistoryRepository;
    private final UserRepository userRepository;

    public ComplaintService(
            ComplaintRepository complaintRepository,
            ComplaintHistoryRepository complaintHistoryRepository,
            UserRepository userRepository) {

        this.complaintRepository = complaintRepository;
        this.complaintHistoryRepository = complaintHistoryRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public ComplaintResponse createComplaint(
            CreateComplaintRequest request,
            User student) {

        Complaint complaint = new Complaint();

        complaint.setTitle(request.getTitle());
        complaint.setDescription(request.getDescription());
        complaint.setCategory(request.getCategory());
        complaint.setBuilding(request.getBuilding());
        complaint.setRoom(request.getRoom());

        // Backend-controlled values
        complaint.setPriority(Priority.MEDIUM);
        complaint.setStatus(ComplaintStatus.SUBMITTED);
        complaint.setStudent(student);
        complaint.setAssignedStaff(null);

        Complaint savedComplaint = complaintRepository.save(complaint);

        // Create initial complaint history
        ComplaintHistory history = new ComplaintHistory();

        history.setComplaint(savedComplaint);
        history.setChangedBy(student);
        history.setOldStatus(null);
        history.setNewStatus(ComplaintStatus.SUBMITTED);
        history.setRemarks("Complaint submitted.");

        complaintHistoryRepository.save(history);

        return new ComplaintResponse(
                savedComplaint.getId(),
                savedComplaint.getTitle(),
                savedComplaint.getDescription(),
                savedComplaint.getCategory(),
                savedComplaint.getBuilding(),
                savedComplaint.getRoom(),
                savedComplaint.getPriority(),
                savedComplaint.getStatus(),
                student.getId(),
                student.getName(),
                null,
                savedComplaint.getCreatedAt(),
                savedComplaint.getUpdatedAt()
        );
    }

    @Transactional(readOnly = true)
    public List<ComplaintResponse> getMyComplaints(User student) {

        List<Complaint> complaints =
                complaintRepository.findByStudent_IdOrderByCreatedAtDesc(
                        student.getId()
                );

        return complaints.stream()
                .map(complaint -> new ComplaintResponse(
                        complaint.getId(),
                        complaint.getTitle(),
                        complaint.getDescription(),
                        complaint.getCategory(),
                        complaint.getBuilding(),
                        complaint.getRoom(),
                        complaint.getPriority(),
                        complaint.getStatus(),
                        student.getId(),
                        student.getName(),
                        complaint.getAssignedStaff() != null
                                ? complaint.getAssignedStaff().getId()
                                : null,
                        complaint.getCreatedAt(),
                        complaint.getUpdatedAt()
                ))
                .toList();
    }

    @Transactional(readOnly = true)
    public ComplaintResponse getComplaintById(Long complaintId, User student) {

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Complaint not found"
                ));

        // Verify complaint ownership
        if (!complaint.getStudent().getId().equals(student.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Complaint not found"
            );
        }

        return new ComplaintResponse(
                complaint.getId(),
                complaint.getTitle(),
                complaint.getDescription(),
                complaint.getCategory(),
                complaint.getBuilding(),
                complaint.getRoom(),
                complaint.getPriority(),
                complaint.getStatus(),
                student.getId(),
                student.getName(),
                complaint.getAssignedStaff() != null
                        ? complaint.getAssignedStaff().getId()
                        : null,
                complaint.getCreatedAt(),
                complaint.getUpdatedAt()
        );
    }
    
    @Transactional(readOnly = true)
    public List<ComplaintHistoryResponse> getComplaintHistory(
            Long complaintId, User requester) {

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Complaint not found"
                ));

        // Verify access permissions
        boolean isAdmin = requester.getRole() == Role.ADMIN;

        boolean isStudentOwner = requester.getRole() == Role.STUDENT &&
                complaint.getStudent().getId().equals(requester.getId());

        boolean isAssignedStaff = requester.getRole() == Role.STAFF &&
                complaint.getAssignedStaff() != null &&
                complaint.getAssignedStaff().getId().equals(requester.getId());

        if (!isAdmin && !isStudentOwner && !isAssignedStaff) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Complaint not found"
            );
        }

        return complaintHistoryRepository
                .findByComplaint_IdOrderByCreatedAtAsc(complaintId)
                .stream()
                .map(history -> new ComplaintHistoryResponse(
                        history.getId(),
                        history.getOldStatus(),
                        history.getNewStatus(),
                        history.getChangedBy().getId(),
                        history.getChangedBy().getName(),
                        history.getRemarks(),
                        history.getCreatedAt()
                ))
                .toList();
    }

    @Transactional(readOnly = true)
    public List<ComplaintResponse> getAllComplaints(
            ComplaintStatus status,
            Priority priority,
            Category category) {

        List<Complaint> complaints =
                complaintRepository.findAllWithFilters(
                        status,
                        priority,
                        category
                );

        return complaints.stream()
                .map(complaint -> new ComplaintResponse(
                        complaint.getId(),
                        complaint.getTitle(),
                        complaint.getDescription(),
                        complaint.getCategory(),
                        complaint.getBuilding(),
                        complaint.getRoom(),
                        complaint.getPriority(),
                        complaint.getStatus(),
                        complaint.getStudent().getId(),
                        complaint.getStudent().getName(),
                        complaint.getAssignedStaff() != null
                                ? complaint.getAssignedStaff().getId()
                                : null,
                        complaint.getCreatedAt(),
                        complaint.getUpdatedAt()
                ))
                .toList();
    }

    @Transactional(readOnly = true)
    public ComplaintResponse getComplaintDetails(Long complaintId) {

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Complaint not found"
                ));

        return new ComplaintResponse(
                complaint.getId(),
                complaint.getTitle(),
                complaint.getDescription(),
                complaint.getCategory(),
                complaint.getBuilding(),
                complaint.getRoom(),
                complaint.getPriority(),
                complaint.getStatus(),
                complaint.getStudent().getId(),
                complaint.getStudent().getName(),
                complaint.getAssignedStaff() != null
                        ? complaint.getAssignedStaff().getId()
                        : null,
                complaint.getCreatedAt(),
                complaint.getUpdatedAt()
        );
    }

    @Transactional
    public ComplaintResponse updatePriority(
            Long complaintId,
            Priority newPriority) {

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Complaint not found"
                ));

        // Prevent priority updates for resolved complaints
        if (complaint.getStatus() == ComplaintStatus.RESOLVED) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Priority cannot be updated for resolved complaints"
            );
        }

        complaint.setPriority(newPriority);

        Complaint updatedComplaint = complaintRepository.save(complaint);

        return new ComplaintResponse(
                updatedComplaint.getId(),
                updatedComplaint.getTitle(),
                updatedComplaint.getDescription(),
                updatedComplaint.getCategory(),
                updatedComplaint.getBuilding(),
                updatedComplaint.getRoom(),
                updatedComplaint.getPriority(),
                updatedComplaint.getStatus(),
                updatedComplaint.getStudent().getId(),
                updatedComplaint.getStudent().getName(),
                updatedComplaint.getAssignedStaff() != null
                        ? updatedComplaint.getAssignedStaff().getId()
                        : null,
                updatedComplaint.getCreatedAt(),
                updatedComplaint.getUpdatedAt()
        );
    }

    @Transactional
    public ComplaintResponse assignComplaint(
            Long complaintId,
            Long staffId,
            User admin) {

        // Find complaint
        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Complaint not found"
                ));

        // Find staff member
        User staff = userRepository.findById(staffId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Staff member not found"
                ));

        // Verify STAFF role
        if (staff.getRole() != Role.STAFF) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Selected user is not a staff member"
            );
        }

        // Prevent assignment of resolved complaints
        if (complaint.getStatus() == ComplaintStatus.RESOLVED) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Resolved complaints cannot be assigned"
            );
        }

        ComplaintStatus oldStatus = complaint.getStatus();

        // Assign staff and update status
        complaint.setAssignedStaff(staff);
        complaint.setStatus(ComplaintStatus.ASSIGNED);

        Complaint savedComplaint = complaintRepository.save(complaint);

        // Create complaint history
        ComplaintHistory history = new ComplaintHistory();

        history.setComplaint(savedComplaint);
        history.setChangedBy(admin);
        history.setOldStatus(oldStatus);
        history.setNewStatus(ComplaintStatus.ASSIGNED);
        history.setRemarks("Complaint assigned to " + staff.getName());

        complaintHistoryRepository.save(history);

        return new ComplaintResponse(
                savedComplaint.getId(),
                savedComplaint.getTitle(),
                savedComplaint.getDescription(),
                savedComplaint.getCategory(),
                savedComplaint.getBuilding(),
                savedComplaint.getRoom(),
                savedComplaint.getPriority(),
                savedComplaint.getStatus(),
                savedComplaint.getStudent().getId(),
                savedComplaint.getStudent().getName(),
                staff.getId(),
                savedComplaint.getCreatedAt(),
                savedComplaint.getUpdatedAt()
        );
    }

    @Transactional(readOnly = true)
    public List<ComplaintResponse> getAssignedComplaints(User staff) {

        List<Complaint> complaints =
                complaintRepository.findByAssignedStaff_IdOrderByCreatedAtDesc(
                        staff.getId()
                );

        return complaints.stream()
                .map(complaint -> new ComplaintResponse(
                        complaint.getId(),
                        complaint.getTitle(),
                        complaint.getDescription(),
                        complaint.getCategory(),
                        complaint.getBuilding(),
                        complaint.getRoom(),
                        complaint.getPriority(),
                        complaint.getStatus(),
                        complaint.getStudent().getId(),
                        complaint.getStudent().getName(),
                        staff.getId(),
                        complaint.getCreatedAt(),
                        complaint.getUpdatedAt()
                ))
                .toList();
    }

    @Transactional(readOnly = true)
    public ComplaintResponse getAssignedComplaintDetails(
            Long complaintId, User staff) {

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Complaint not found"
                ));

        // Verify assignment ownership
        if (complaint.getAssignedStaff() == null ||
                !complaint.getAssignedStaff().getId().equals(staff.getId())) {

            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Complaint not found"
            );
        }

        return new ComplaintResponse(
                complaint.getId(),
                complaint.getTitle(),
                complaint.getDescription(),
                complaint.getCategory(),
                complaint.getBuilding(),
                complaint.getRoom(),
                complaint.getPriority(),
                complaint.getStatus(),
                complaint.getStudent().getId(),
                complaint.getStudent().getName(),
                staff.getId(),
                complaint.getCreatedAt(),
                complaint.getUpdatedAt()
        );
    }

    @Transactional
    public ComplaintResponse updateComplaintStatus(
            Long complaintId,
            ComplaintStatus newStatus,
            String remarks,
            User staff) {

        // Find complaint
        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Complaint not found"
                ));

        // Verify assignment ownership
        if (complaint.getAssignedStaff() == null ||
                !complaint.getAssignedStaff().getId().equals(staff.getId())) {

            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Complaint not found"
            );
        }

        ComplaintStatus oldStatus = complaint.getStatus();

        // Validate status transition
        if (oldStatus == ComplaintStatus.ASSIGNED
                && newStatus != ComplaintStatus.IN_PROGRESS) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Assigned complaints can only move to IN_PROGRESS"
            );
        }

        if (oldStatus == ComplaintStatus.IN_PROGRESS
                && newStatus != ComplaintStatus.RESOLVED) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "In-progress complaints can only move to RESOLVED"
            );
        }

        if (oldStatus != ComplaintStatus.ASSIGNED
                && oldStatus != ComplaintStatus.IN_PROGRESS) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid complaint status transition"
            );
        }

        // Update complaint status
        complaint.setStatus(newStatus);

        Complaint savedComplaint = complaintRepository.save(complaint);

        // Create history record
        ComplaintHistory history = new ComplaintHistory();

        history.setComplaint(savedComplaint);
        history.setChangedBy(staff);
        history.setOldStatus(oldStatus);
        history.setNewStatus(newStatus);
        history.setRemarks(remarks);

        complaintHistoryRepository.save(history);

        return new ComplaintResponse(
                savedComplaint.getId(),
                savedComplaint.getTitle(),
                savedComplaint.getDescription(),
                savedComplaint.getCategory(),
                savedComplaint.getBuilding(),
                savedComplaint.getRoom(),
                savedComplaint.getPriority(),
                savedComplaint.getStatus(),
                savedComplaint.getStudent().getId(),
                savedComplaint.getStudent().getName(),
                staff.getId(),
                savedComplaint.getCreatedAt(),
                savedComplaint.getUpdatedAt()
        );
    }

    @Transactional(readOnly = true)
    public DashboardResponse getDashboardStatistics() {

        long totalComplaints = complaintRepository.count();

        long submittedComplaints =
                complaintRepository.countByStatus(ComplaintStatus.SUBMITTED);

        long assignedComplaints =
                complaintRepository.countByStatus(ComplaintStatus.ASSIGNED);

        long inProgressComplaints =
                complaintRepository.countByStatus(ComplaintStatus.IN_PROGRESS);

        long resolvedComplaints =
                complaintRepository.countByStatus(ComplaintStatus.RESOLVED);

        return new DashboardResponse(
                totalComplaints,
                submittedComplaints,
                assignedComplaints,
                inProgressComplaints,
                resolvedComplaints
        );
    }
}