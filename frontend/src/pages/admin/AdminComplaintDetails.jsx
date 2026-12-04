import { useCallback, useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
    ArrowLeft,
    FileText,
    MapPin,
    User,
    Calendar,
    Clock,
    History,
    AlertCircle,
    UserCheck,
    Save,
} from "lucide-react";

import api from "../../services/api";

const AdminComplaintDetails = () => {
    const { id } = useParams();

    const [complaint, setComplaint] = useState(null);
    const [staff, setStaff] = useState([]);
    const [history, setHistory] = useState([]);

    const [priority, setPriority] = useState("");
    const [staffId, setStaffId] = useState("");

    const [loading, setLoading] = useState(true);
    const [savingPriority, setSavingPriority] = useState(false);
    const [assigningStaff, setAssigningStaff] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchData = useCallback(async () => {
        try {
            setError("");

            const [complaintResponse, staffResponse, historyResponse] =
                await Promise.all([
                    api.get(`/admin/complaints/${id}`),
                    api.get("/admin/staff"),
                    api.get(`/complaints/${id}/history`),
                ]);

            const complaintData = complaintResponse.data;

            setComplaint(complaintData);
            setPriority(complaintData.priority);
            setStaffId(complaintData.assignedStaffId ?? "");
            setStaff(staffResponse.data);
            setHistory(historyResponse.data);

        } catch (err) {
            setError("Unable to load complaint details. Please try again.");
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handlePriorityUpdate = async () => {
        try {
            setSavingPriority(true);
            setError("");
            setMessage("");

            const response = await api.patch(
                `/admin/complaints/${id}/priority`,
                { priority }
            );

            setComplaint(response.data);
            setPriority(response.data.priority);
            setMessage("Complaint priority updated successfully!");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update complaint priority."
            );
        } finally {
            setSavingPriority(false);
        }
    };

    const handleStaffAssignment = async () => {
        if (!staffId) {
            setError("Please select a staff member.");
            return;
        }

        try {
            setAssigningStaff(true);
            setError("");
            setMessage("");

            const response = await api.post(
                `/admin/complaints/${id}/assign`,
                { staffId: Number(staffId) }
            );

            setComplaint(response.data);
            setStaffId(response.data.assignedStaffId ?? "");
            setMessage("Staff member assigned successfully!");

            // Refresh complaint history
            const historyResponse = await api.get(
                `/complaints/${id}/history`
            );

            setHistory(historyResponse.data);

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to assign staff member."
            );
        } finally {
            setAssigningStaff(false);
        }
    };

    if (loading) {
        return <div className="admin-loading">Loading complaint details...</div>;
    }

    if (error && !complaint) {
        return (
            <div className="admin-complaint-details-page">
                <div className="error-message">{error}</div>
                <button onClick={fetchData}>Try Again</button>
            </div>
        );
    }

    if (!complaint) {
        return <div className="empty-state">Complaint not found.</div>;
    }

    return (
        <div className="admin-complaint-details-page">
            <Link to="/admin/complaints" className="back-link">
                <ArrowLeft size={17} />
                Back to Complaints
            </Link>

            <div className="page-heading">
                <div>
                    <h2>Complaint Details</h2>
                    <p>Review and manage complaint #{complaint.id}</p>
                </div>
            </div>

            {message && (
                <div className="success-message">{message}</div>
            )}

            {error && (
                <div className="error-message">{error}</div>
            )}

            {/* Complaint Information */}
            <section className="admin-complaint-info-card">

                <div className="admin-detail-header">
                    <div>
                        <span className="complaint-id">Complaint #{complaint.id}</span>
                        <h3>{complaint.title}</h3>
                    </div>

                    <span className={`status-badge ${complaint.status.toLowerCase()}`}>
            {complaint.status.replaceAll("_", " ")}
        </span>
                </div>

                <div className="admin-detail-description">
                    <h4>Description</h4>
                    <p>{complaint.description}</p>
                </div>

                <div className="admin-detail-grid">

                    <div className="admin-detail-item">
                        <FileText size={18} />
                        <div>
                            <span>Category</span>
                            <strong>{complaint.category.replaceAll("_", " ")}</strong>
                        </div>
                    </div>

                    <div className="admin-detail-item">
                        <AlertCircle size={18} />
                        <div>
                            <span>Priority</span>
                            <strong>{complaint.priority}</strong>
                        </div>
                    </div>

                    <div className="admin-detail-item">
                        <MapPin size={18} />
                        <div>
                            <span>Location</span>
                            <strong>
                                {complaint.building || "N/A"}
                                {complaint.room ? `, Room ${complaint.room}` : ""}
                            </strong>
                        </div>
                    </div>

                    <div className="admin-detail-item">
                        <User size={18} />
                        <div>
                            <span>Submitted By</span>
                            <strong>{complaint.studentName}</strong>
                            <small>Student ID: {complaint.studentId}</small>
                        </div>
                    </div>

                    <div className="admin-detail-item">
                        <Calendar size={18} />
                        <div>
                            <span>Created At</span>
                            <strong>
                                {new Date(complaint.createdAt).toLocaleString()}
                            </strong>
                        </div>
                    </div>

                    <div className="admin-detail-item">
                        <Clock size={18} />
                        <div>
                            <span>Last Updated</span>
                            <strong>
                                {new Date(complaint.updatedAt).toLocaleString()}
                            </strong>
                        </div>
                    </div>

                </div>
            </section>

            {/* Priority Management */}
            {complaint.status !== "RESOLVED" && (
                <section className="admin-action-card">

                    <div className="admin-action-heading">
                        <div className="admin-action-icon priority-icon">
                            <AlertCircle size={20} />
                        </div>

                        <div>
                            <h3>Manage Priority</h3>
                            <p>Update the priority level of this complaint.</p>
                        </div>
                    </div>



                    <div className="admin-action-controls">

                        <select
                            value={priority}
                            onChange={(e) => setPriority(e.target.value)}
                        >
                            <option value="LOW">Low</option>
                            <option value="MEDIUM">Medium</option>
                            <option value="HIGH">High</option>
                        </select>

                        <button
                            className="admin-action-button"
                            onClick={handlePriorityUpdate}
                            disabled={savingPriority || priority === complaint.priority}
                        >
                            <Save size={16} />
                            {savingPriority ? "Updating..." : "Update Priority"}
                        </button>

                    </div>
                </section>
            )}

            {/* Staff Assignment */}
            {complaint.status !== "RESOLVED" && (
                <section className="admin-action-card">

                    <div className="admin-action-heading">
                        <div className="admin-action-icon staff-icon">
                            <UserCheck size={20} />
                        </div>

                        <div>
                            <h3>Assign Staff Member</h3>
                            <p>
                                Select a staff member responsible for resolving this complaint.
                            </p>
                        </div>
                    </div>

                    <div className="admin-action-controls">

                        <select
                            value={staffId}
                            onChange={(e) => setStaffId(e.target.value)}
                        >
                            <option value="">Select Staff Member</option>

                            {staff.map((member) => (
                                <option key={member.id} value={member.id}>
                                    {member.name} ({member.email})
                                </option>
                            ))}
                        </select>

                        <button
                            className="admin-action-button"
                            onClick={handleStaffAssignment}
                            disabled={assigningStaff || !staffId ||
                                Number(staffId) === complaint.assignedStaffId}
                        >
                            <UserCheck size={16} />
                            {assigningStaff ? "Assigning..." : "Assign Staff"}
                        </button>

                    </div>

                    <div className="current-assignment">
                        <span>Currently Assigned Staff ID:</span>
                        <strong>{complaint.assignedStaffId ?? "Unassigned"}</strong>
                    </div>

                </section>
            )}

            {/* Complaint History */}
            <section className="admin-history-section">

                <div className="admin-history-heading">
                    <div className="admin-action-icon history-icon">
                        <History size={20} />
                    </div>

                    <div>
                        <h3>Complaint History</h3>
                        <p>Track the status changes and updates made to this complaint.</p>
                    </div>
                </div>

                {history.length === 0 ? (
                    <div className="empty-state">
                        <Clock size={30} />
                        <p>No history records available yet.</p>
                    </div>
                ) : (
                    <div className="admin-history-timeline">

                        {history.map((item, index) => (
                            <div className="admin-history-item" key={item.id ?? index}>

                                <div className="admin-history-indicator">
                                    <span className="admin-history-dot"></span>

                                    {index !== history.length - 1 && (
                                        <span className="admin-history-line"></span>
                                    )}
                                </div>

                                <div className="admin-history-content">

                                    <div className="admin-history-status">
                                        <strong>
                                            {item.oldStatus
                                                ? item.oldStatus.replaceAll("_", " ")
                                                : "CREATED"}
                                        </strong>

                                        <span>→</span>

                                        <strong>
                                            {item.newStatus.replaceAll("_", " ")}
                                        </strong>
                                    </div>

                                    <p>
                                        Updated by: {item.changedByName || "System"}
                                    </p>

                                    {item.remarks && (
                                        <p className="admin-history-remarks">
                                            {item.remarks}
                                        </p>
                                    )}

                                    <small>
                                        {new Date(item.createdAt).toLocaleString()}
                                    </small>

                                </div>
                            </div>
                        ))}

                    </div>
                )}

            </section>
        </div>
    );
};

export default AdminComplaintDetails;