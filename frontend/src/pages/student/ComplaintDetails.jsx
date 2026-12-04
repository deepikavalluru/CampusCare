import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
    Clock,
    ArrowLeft,
    MapPin,
    FileText,
    User,
    CalendarDays,
    CheckCircle,
} from "lucide-react";

import api from "../../services/api";

const ComplaintDetails = () => {
    const { id } = useParams();

    const [complaint, setComplaint] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchDetails = async () => {
            setLoading(true);
            setError("");

            try {
                const [complaintResponse, historyResponse] =
                    await Promise.all([
                        api.get(`/complaints/${id}`),
                        api.get(`/complaints/${id}/history`),
                    ]);

                setComplaint(complaintResponse.data);
                setHistory(historyResponse.data);
            } catch (err) {
                setError("Unable to load complaint details.");
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id]);

    if (loading) return <p>Loading complaint details...</p>;

    if (error) {
        return <p className="error-message">{error}</p>;
    }

    if (!complaint) return <p>Complaint not found.</p>;

    return (
        <div className="complaint-details-page">

            {/* Back Navigation */}
            <Link to="/student/complaints" className="back-link">
                <ArrowLeft size={18} />
                Back to My Complaints
            </Link>

            {/* Complaint Overview */}
            <section className="details-card">

                <div className="details-header">
                    <div>
                        <span className="complaint-id">
                            COMPLAINT #{complaint.id}
                        </span>

                        <h2>{complaint.title}</h2>
                    </div>

                    <span className={`status-badge ${complaint.status.toLowerCase()}`}>
                        {complaint.status.replaceAll("_", " ")}
                    </span>
                </div>

                <div className="complaint-description">
                    <h3>Description</h3>
                    <p>{complaint.description}</p>
                </div>

                <div className="details-divider"></div>

                <h3 className="details-section-title">
                    Complaint Information
                </h3>

                <div className="details-grid">

                    <div className="detail-item">
                        <FileText size={19} />
                        <div>
                            <span>Category</span>
                            <strong>
                                {complaint.category.replaceAll("_", " ")}
                            </strong>
                        </div>
                    </div>

                    <div className="detail-item">
                        <AlertCircleIcon />
                        <div>
                            <span>Priority</span>
                            <strong>
                                <span className={`priority-badge ${complaint.priority.toLowerCase()}`}>
                                    {complaint.priority}
                                </span>
                            </strong>
                        </div>
                    </div>

                    <div className="detail-item">
                        <MapPin size={19} />
                        <div>
                            <span>Building</span>
                            <strong>{complaint.building}</strong>
                        </div>
                    </div>

                    <div className="detail-item">
                        <MapPin size={19} />
                        <div>
                            <span>Room</span>
                            <strong>{complaint.room || "Not specified"}</strong>
                        </div>
                    </div>

                    <div className="detail-item">
                        <User size={19} />
                        <div>
                            <span>Assigned Staff</span>
                            <strong>
                                {complaint.assignedStaffId ?? "Not assigned"}
                            </strong>
                        </div>
                    </div>

                    <div className="detail-item">
                        <CalendarDays size={19} />
                        <div>
                            <span>Submitted On</span>
                            <strong>
                                {new Date(complaint.createdAt).toLocaleString()}
                            </strong>
                        </div>
                    </div>

                </div>
            </section>

            {/* Complaint History */}
            <section className="history-section">

                <div className="history-heading">
                    <div className="history-heading-icon">
                        <Clock size={21} />
                    </div>

                    <div>
                        <h2>Complaint Timeline</h2>
                        <p>Track every update made to your complaint.</p>
                    </div>
                </div>

                {history.length === 0 ? (
                    <div className="history-empty">
                        <Clock size={30} />
                        <p>No history available yet.</p>
                    </div>
                ) : (
                    <div className="history-timeline">

                        {history.map((item, index) => (
                            <div className="history-item" key={item.id}>

                                <div className="timeline-indicator">
                                    <div className="timeline-dot">
                                        <CheckCircle size={15} />
                                    </div>

                                    {index !== history.length - 1 && (
                                        <div className="timeline-line"></div>
                                    )}
                                </div>

                                <div className="history-content">

                                    <h3>
                                        {item.oldStatus
                                            ? `${item.oldStatus.replaceAll("_", " ")} → ${item.newStatus.replaceAll("_", " ")}`
                                            : item.newStatus.replaceAll("_", " ")}
                                    </h3>

                                    <p className="history-updated-by">
                                        Updated by: {item.changedByName}
                                    </p>

                                    {item.remarks && (
                                        <div className="history-remarks">
                                            <strong>Remarks</strong>
                                            <p>{item.remarks}</p>
                                        </div>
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

const AlertCircleIcon = () => (
    <Clock size={19} />
);

export default ComplaintDetails;