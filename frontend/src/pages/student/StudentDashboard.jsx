import { useCallback, useEffect, useState } from "react";
import {
    FileText,
    Clock,
    CheckCircle,
    AlertCircle,
    PlusCircle,
    ClipboardList,
    ArrowRight,
    RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const StudentDashboard = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchComplaints = useCallback(async () => {
        try {
            setError("");
            const response = await api.get("/complaints/my");
            setComplaints(response.data);
        } catch (err) {
            setError("Unable to load your complaints.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchComplaints();
    }, [fetchComplaints]);

    const stats = [
        {
            label: "Total Complaints",
            value: complaints.length,
            icon: FileText,
            color: "blue",
        },
        {
            label: "Submitted",
            value: complaints.filter(c => c.status === "SUBMITTED").length,
            icon: AlertCircle,
            color: "orange",
        },
        {
            label: "In Progress",
            value: complaints.filter(c => c.status === "IN_PROGRESS").length,
            icon: Clock,
            color: "purple",
        },
        {
            label: "Resolved",
            value: complaints.filter(c => c.status === "RESOLVED").length,
            icon: CheckCircle,
            color: "green",
        },
    ];

    const recentComplaints = [...complaints]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5);

    return (
        <div className="student-dashboard">

            <div className="welcome-section">
                <div>
                    <h2>Welcome Back!</h2>
                    <p>
                        Track your complaints and stay updated on
                        campus issue resolution.
                    </p>
                </div>

                <Link to="/student/submit" className="welcome-button">
                    <PlusCircle size={18} />
                    New Complaint
                </Link>
            </div>

            <div className="section-heading">
                <div>
                    <h3>Dashboard Overview</h3>
                    <p>Your complaint activity at a glance.</p>
                </div>

                <button
                    className="staff-refresh-button"
                    onClick={() => {
                        setLoading(true);
                        fetchComplaints();
                    }}
                    disabled={loading}
                >
                    <RefreshCw size={16} />
                    Refresh
                </button>
            </div>

            {error && (
                <div className="error-message">
                    {error}
                    <button onClick={fetchComplaints}>Try Again</button>
                </div>
            )}

            <div className="stats-grid">
                {stats.map(stat => {
                    const Icon = stat.icon;

                    return (
                        <div className="stat-card" key={stat.label}>
                            <div className={`stat-icon ${stat.color}`}>
                                <Icon size={22} />
                            </div>

                            <div className="stat-info">
                                <p>{stat.label}</p>
                                <h3>{loading ? "..." : stat.value}</h3>
                            </div>
                        </div>
                    );
                })}
            </div>

            <section className="recent-complaints">
                <div className="section-heading">
                    <div>
                        <h3>Recent Complaints</h3>
                        <p>Your latest submitted complaints.</p>
                    </div>

                    <Link to="/student/complaints" className="view-all-link">
                        View All <ArrowRight size={16} />
                    </Link>
                </div>

                {loading ? (
                    <div className="empty-state">
                        Loading complaints...
                    </div>
                ) : recentComplaints.length === 0 ? (
                    <div className="empty-state">
                        <ClipboardList size={35} />
                        <h3>No complaints yet</h3>
                        <p>Submit your first complaint to get started.</p>
                        <Link to="/student/submit" className="welcome-button">
                            <PlusCircle size={17} />
                            Submit Complaint
                        </Link>
                    </div>
                ) : (
                    <div className="recent-complaints-list">
                        {recentComplaints.map(complaint => (
                            <div className="recent-complaint-item" key={complaint.id}>
                                <div>
                                    <h4>{complaint.title}</h4>
                                    <p>
                                        #{complaint.id} ·{" "}
                                        {complaint.category.replaceAll("_", " ")}
                                    </p>
                                </div>

                                <div className="recent-complaint-right">
                                    <span className={`status-badge ${complaint.status.toLowerCase()}`}>
                                        {complaint.status.replaceAll("_", " ")}
                                    </span>

                                    <Link to={`/student/complaints/${complaint.id}`}>
                                        View
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>

        </div>
    );
};

export default StudentDashboard;