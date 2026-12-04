import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Eye,
    RefreshCw,
    Search,
    ClipboardList,
} from "lucide-react";

import api from "../../services/api";

const AssignedComplaints = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState("");

    const fetchComplaints = useCallback(async () => {
        try {
            setError("");

            const response = await api.get("/staff/complaints");
            setComplaints(response.data);

        } catch (err) {
            setError("Unable to load assigned complaints.");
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

    return (
        <div className="staff-complaints-page">

            {/* Page Heading */}
            <div className="staff-page-heading">
                <div>
                    <h2>Assigned Complaints</h2>
                    <p>
                        View and manage complaints assigned to you.
                    </p>
                </div>

                <button
                    className="staff-refresh-button"
                    onClick={handleRefresh}
                    disabled={refreshing}
                >
                    <RefreshCw
                        size={17}
                        className={refreshing ? "spin" : ""}
                    />
                    Refresh
                </button>
            </div>

            {/* Complaints Table */}
            <section className="staff-complaints-table-section">

                <div className="staff-table-heading">
                    <div>
                        <h3>My Assigned Complaints</h3>
                        <span className="staff-complaint-count">
                            {complaints.length} {complaints.length === 1 ? "complaint" : "complaints"} found
                        </span>
                    </div>
                </div>

                {loading ? (
                    <p className="staff-loading">
                        Loading complaints...
                    </p>
                ) : error ? (
                    <div className="error-message">
                        {error}
                        <button onClick={handleRefresh}>
                            Try Again
                        </button>
                    </div>
                ) : complaints.length === 0 ? (
                    <div className="staff-empty-state">
                        <ClipboardList size={35} />
                        <h3>No assigned complaints</h3>
                        <p>
                            Complaints assigned to you will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="staff-table-container">

                        <table className="staff-complaints-table">

                            <thead>
                            <tr>
                                <th>ID</th>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Priority</th>
                                <th>Status</th>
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
                                        <Link
                                            to={`/staff/complaints/${complaint.id}`}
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

        </div>
    );
};

export default AssignedComplaints;