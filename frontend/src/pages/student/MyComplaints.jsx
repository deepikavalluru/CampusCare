import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Eye,
    RefreshCw,
    FileText,
    Clock,
    CheckCircle,
    AlertCircle,
} from "lucide-react";

import api from "../../services/api";

const MyComplaints = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refreshing, setRefreshing] = useState(false);

    const fetchComplaints = useCallback(async () => {
        try {
            setError("");
            const response = await api.get("/complaints/my");
            setComplaints(response.data);
        } catch (err) {
            setError("Unable to load your complaints.");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, []);

    useEffect(() => {
        fetchComplaints();
    }, [fetchComplaints]);

    const handleRefresh = () => {
        setRefreshing(true);
        fetchComplaints();
    };

    const stats = [
        {
            title: "Total Complaints",
            value: complaints.length,
            icon: FileText,
        },
        {
            title: "Submitted",
            value: complaints.filter(c => c.status === "SUBMITTED").length,
            icon: Clock,
        },
        {
            title: "In Progress",
            value: complaints.filter(c => c.status === "IN_PROGRESS").length,
            icon: AlertCircle,
        },
        {
            title: "Resolved",
            value: complaints.filter(c => c.status === "RESOLVED").length,
            icon: CheckCircle,
        },
    ];

    if (loading) {
        return <p>Loading complaints...</p>;
    }

    return (
        <div className="my-complaints-page">

            {/* Page Heading */}
            <div className="page-heading">
                <div>
                    <h2>My Complaints</h2>
                    <p>
                        Track your submitted complaints and monitor their progress.
                    </p>
                </div>

                <button
                    onClick={handleRefresh}
                    className="refresh-button"
                    disabled={refreshing}
                >
                    <RefreshCw
                        size={17}
                        className={refreshing ? "spin" : ""}
                    />
                    Refresh
                </button>
            </div>

            {/* Error Message */}
            {error && (
                <div className="error-message">
                    {error}
                    <button onClick={handleRefresh}>Try Again</button>
                </div>
            )}

            {!error && (
                <>
                    {/* Statistics */}
                    <section className="complaint-stats-grid">
                        {stats.map((stat) => {
                            const Icon = stat.icon;

                            return (
                                <div className="complaint-stat-card" key={stat.title}>
                                    <div className="complaint-stat-icon">
                                        <Icon size={22} />
                                    </div>

                                    <div>
                                        <p>{stat.title}</p>
                                        <h3>{stat.value}</h3>
                                    </div>
                                </div>
                            );
                        })}
                    </section>

                    {/* Complaints Table */}
                    <section className="complaints-list-section">

                        <div className="complaints-list-heading">
                            <div>
                                <h3>All Complaints</h3>
                                <p>
                                    {complaints.length} complaint(s) found
                                </p>
                            </div>
                        </div>

                        {complaints.length === 0 ? (
                            <div className="empty-state">
                                <FileText size={38} />
                                <h3>No complaints yet</h3>
                                <p>
                                    You haven't submitted any complaints.
                                </p>

                                <Link
                                    to="/student/submit"
                                    className="empty-state-button"
                                >
                                    Submit your first complaint
                                </Link>
                            </div>
                        ) : (
                            <div className="complaints-table-container">
                                <table className="complaints-table">
                                    <thead>
                                    <tr>
                                        <th>ID</th>
                                        <th>Title</th>
                                        <th>Category</th>
                                        <th>Priority</th>
                                        <th>Status</th>
                                        <th>Date</th>
                                        <th>Action</th>
                                    </tr>
                                    </thead>

                                    <tbody>
                                    {complaints.map((complaint) => (
                                        <tr key={complaint.id}>
                                            <td>#{complaint.id}</td>

                                            <td className="complaint-title-cell">
                                                {complaint.title}
                                            </td>

                                            <td>
                                                {complaint.category.replaceAll("_", " ")}
                                            </td>

                                            <td>
                                                    <span className={`priority-badge ${complaint.priority.toLowerCase()}`}>
                                                        {complaint.priority}
                                                    </span>
                                            </td>

                                            <td>
                                                    <span className={`status-badge ${complaint.status.toLowerCase()}`}>
                                                        {complaint.status.replaceAll("_", " ")}
                                                    </span>
                                            </td>

                                            <td>
                                                {complaint.createdAt
                                                    ? new Date(complaint.createdAt).toLocaleDateString()
                                                    : "—"}
                                            </td>

                                            <td>
                                                <Link
                                                    to={`/student/complaints/${complaint.id}`}
                                                    className="view-button"
                                                >
                                                    <Eye size={16} />
                                                    View
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </section>
                </>
            )}
        </div>
    );
};

export default MyComplaints;