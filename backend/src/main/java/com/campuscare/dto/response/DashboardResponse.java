package com.campuscare.dto.response;

public class DashboardResponse {

    private long totalComplaints;
    private long submittedComplaints;
    private long assignedComplaints;
    private long inProgressComplaints;
    private long resolvedComplaints;

    public DashboardResponse(
            long totalComplaints,
            long submittedComplaints,
            long assignedComplaints,
            long inProgressComplaints,
            long resolvedComplaints) {

        this.totalComplaints = totalComplaints;
        this.submittedComplaints = submittedComplaints;
        this.assignedComplaints = assignedComplaints;
        this.inProgressComplaints = inProgressComplaints;
        this.resolvedComplaints = resolvedComplaints;
    }

    public long getTotalComplaints() {
        return totalComplaints;
    }

    public long getSubmittedComplaints() {
        return submittedComplaints;
    }

    public long getAssignedComplaints() {
        return assignedComplaints;
    }

    public long getInProgressComplaints() {
        return inProgressComplaints;
    }

    public long getResolvedComplaints() {
        return resolvedComplaints;
    }
}