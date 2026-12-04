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
    Save,
    CheckCircle,
} from "lucide-react";

import api from "../../services/api";

const StaffComplaintDetails = () => {
    const { id } = useParams();

    const [complaint, setComplaint] = useState(null);
    const [history, setHistory] = useState([]);

    const [newStatus, setNewStatus] = useState("");
    const [remarks, setRemarks] = useState("");

    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchData = useCallback(async () => {
        try {
            setError("");

            const [complaintResponse, historyResponse] =
                await Promise.all([
                    api.get(`/staff/complaints/${id}`),
                    api.get(`/complaints/${id}/history`),
                ]);

            const complaintData = complaintResponse.data;

            setComplaint(complaintData);
            setHistory(historyResponse.data);

            // Set the next permitted status
            if (complaintData.status === "ASSIGNED") {
                setNewStatus("IN_PROGRESS");
            } else if (complaintData.status === "IN_PROGRESS") {
                setNewStatus("RESOLVED");
            }

        } catch (err) {
            setError("Unable to load complaint details.");
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleStatusUpdate = async (e) => {
        e.preventDefault();

        if (!newStatus) {
            setError("Please select a status.");
            return;
        }

        try {
            setUpdating(true);
            setError("");
            setMessage("");

            const response = await api.patch(
                `/staff/complaints/${id}/status`,
                {
                    status: newStatus,
                    remarks: remarks.trim(),
                }
            );

            setComplaint(response.data);
            setRemarks("");

            setMessage("Complaint status updated successfully!");

            // Refresh complaint history
            const historyResponse = await api.get(
                `/complaints/${id}/history`
            );

            setHistory(historyResponse.data);

            // Clear the next status after resolution
            if (response.data.status === "RESOLVED") {
                setNewStatus("");
            }

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to update complaint status."
            );
        } finally {
            setUpdating(false);
        }
    };

    if (loading) {
        return (
            <div className="admin-loading">
                Loading complaint details...
            </div>
        );
    }

    if (error && !complaint) {
        return (
            <div className="staff-complaint-details-page">
                <div className="error-message">{error}</div>
                <button onClick={fetchData}>Try Again</button>
            </div>
        );
    }

    if (!complaint) {
        return <div className="empty-state">Complaint not found.</div>;
    }

    return (
        <div className="staff-complaint-details-page">

            <Link to="/staff/complaints" className="back-link">
                <ArrowLeft size={17} />
                Back to Assigned Complaints
            </Link>

            <div className="page-heading">
                <div>
                    <h2>Complaint Details</h2>
                    <p>Complaint #{complaint.id}</p>
                </div>
            </div>

            {message && (
                <div className="success-message">{message}</div>
            )}

            {error && (
                <div className="error-message">{error}</div>
            )}

            {/* Complaint Information */}
            <section className="staff-complaint-info-card">

                <div className="staff-detail-header">
                    <div>
            <span className="complaint-id">
                Complaint #{complaint.id}
            </span>
                        <h3>{complaint.title}</h3>
                    </div>

                    <span className={`status-badge ${complaint.status.toLowerCase()}`}>
            {complaint.status.replaceAll("_", " ")}
        </span>
                </div>

                <div className="staff-detail-description">
                    <h4>Description</h4>
                    <p>{complaint.description}</p>
                </div>

                <div className="staff-detail-grid">

                    <div className="staff-detail-item">
                        <FileText size={18} />
                        <div>
                            <span>Category</span>
                            <strong>
                                {complaint.category.replaceAll("_", " ")}
                            </strong>
                        </div>
                    </div>

                    <div className="staff-detail-item">
                        <AlertCircle size={18} />
                        <div>
                            <span>Priority</span>
                            <strong>{complaint.priority}</strong>
                        </div>
                    </div>

                    <div className="staff-detail-item">
                        <MapPin size={18} />
                        <div>
                            <span>Location</span>
                            <strong>
                                {complaint.building || "N/A"}
                                {complaint.room ? `, Room ${complaint.room}` : ""}
                            </strong>
                        </div>
                    </div>

                    <div className="staff-detail-item">
                        <User size={18} />
                        <div>
                            <span>Submitted By</span>
                            <strong>{complaint.studentName}</strong>
                        </div>
                    </div>

                    <div className="staff-detail-item">
                        <Calendar size={18} />
                        <div>
                            <span>Created At</span>
                            <strong>
                                {new Date(complaint.createdAt).toLocaleString()}
                            </strong>
                        </div>
                    </div>

                    <div className="staff-detail-item">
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

            {/* Status Update */}
            <section className="staff-status-card">

                <div className="staff-status-heading">
                    <div className="staff-status-icon">
                        <Save size={20} />
                    </div>

                    <div>
                        <h3>Update Complaint Status</h3>
                        <p>Update the progress of this complaint.</p>
                    </div>
                </div>

                {complaint.status === "RESOLVED" ? (
                    <div className="staff-resolved-message">
                        <CheckCircle size={20} />
                        <span>This complaint has been resolved. No further updates are allowed.</span>
                    </div>
                ) : (
                    <form onSubmit={handleStatusUpdate}>

                        <div className="staff-status-form-group">
                            <label htmlFor="newStatus">Next Status</label>

                            <select
                                id="newStatus"
                                value={newStatus}
                                onChange={(e) => setNewStatus(e.target.value)}
                                required
                            >
                                {complaint.status === "ASSIGNED" && (
                                    <option value="IN_PROGRESS">In Progress</option>
                                )}

                                {complaint.status === "IN_PROGRESS" && (
                                    <option value="RESOLVED">Resolved</option>
                                )}
                            </select>
                        </div>

                        <div className="staff-status-form-group">
                            <label htmlFor="remarks">Remarks (Optional)</label>

                            <textarea
                                id="remarks"
                                value={remarks}
                                onChange={(e) => setRemarks(e.target.value)}
                                placeholder="Add details about the work completed..."
                                rows={4}
                            />
                        </div>

                        <button
                            type="submit"
                            className="staff-update-button"
                            disabled={updating || !newStatus}
                        >
                            <Save size={17} />
                            {updating ? "Updating..." : "Update Status"}
                        </button>

                    </form>
                )}

            </section>

            {/* Complaint History */}
            <section className="staff-history-section">

                <div className="staff-history-heading">
                    <div className="staff-status-icon history-icon">
                        <History size={20} />
                    </div>

                    <div>
                        <h3>Complaint History</h3>
                        <p>Track all status changes and updates.</p>
                    </div>
                </div>

                {history.length === 0 ? (
                    <div className="empty-state">
                        <Clock size={30} />
                        <p>No history records available yet.</p>
                    </div>
                ) : (
                    <div className="staff-history-timeline">

                        {history.map((item, index) => (
                            <div className="staff-history-item" key={item.id ?? index}>

                                <div className="staff-history-indicator">
                                    <span className="staff-history-dot"></span>

                                    {index !== history.length - 1 && (
                                        <span className="staff-history-line"></span>
                                    )}
                                </div>

                                <div className="staff-history-content">

                                    <div className="staff-history-status">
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
                                        <p className="staff-history-remarks">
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

export default StaffComplaintDetails;