import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
    Eye,
    RefreshCw,
    Search,
    Filter,
} from "lucide-react";

import api from "../../services/api";

const AdminComplaints = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refreshing, setRefreshing] = useState(false);

    const [filters, setFilters] = useState({
        status: "",
        category: "",
        priority: "",
    });

    const fetchComplaints = useCallback(async () => {
        try {
            setError("");

            const params = {};

            Object.entries(filters).forEach(([key, value]) => {
                if (value) params[key] = value;
            });

            const response = await api.get("/admin/complaints", {
                params,
            });

            setComplaints(response.data);
        } catch (err) {
            setError("Unable to load complaints. Please try again.");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [filters]);

    useEffect(() => {
        fetchComplaints();
    }, [fetchComplaints]);

    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value,
        });
    };

    const handleRefresh = () => {
        setRefreshing(true);
        fetchComplaints();
    };

    return (
        <div className="admin-complaints-page">

            {/* Page Heading */}
            <div className="page-heading">
                <div>
                    <h2>All Complaints</h2>
                    <p>
                        View, monitor, and manage campus complaints.
                    </p>
                </div>

                <button
                    className="refresh-button"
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

            {/* Filters */}
            <section className="admin-filter-section">

                <div className="filter-heading">
                    <Filter size={19} />
                    <h3>Filter Complaints</h3>
                </div>

                <div className="admin-filter-grid">

                    <div className="filter-group">
                        <label>Status</label>
                        <select
                            name="status"
                            value={filters.status}
                            onChange={handleFilterChange}
                        >
                            <option value="">All Statuses</option>
                            <option value="SUBMITTED">Submitted</option>
                            <option value="ASSIGNED">Assigned</option>
                            <option value="IN_PROGRESS">In Progress</option>
                            <option value="RESOLVED">Resolved</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <label>Category</label>
                        <select
                            name="category"
                            value={filters.category}
                            onChange={handleFilterChange}
                        >
                            <option value="">All Categories</option>
                            <option value="ELECTRICAL">Electrical</option>
                            <option value="WATER_SANITATION">Water & Sanitation</option>
                            <option value="NETWORK_WIFI">Network & Wi-Fi</option>
                            <option value="LAB_EQUIPMENT">Lab Equipment</option>
                            <option value="CLASSROOM">Classroom</option>
                            <option value="HOSTEL">Hostel</option>
                            <option value="LIBRARY">Library</option>
                            <option value="OTHER">Other</option>
                        </select>
                    </div>

                    <div className="filter-group">
                        <label>Priority</label>
                        <select
                            name="priority"
                            value={filters.priority}
                            onChange={handleFilterChange}
                        >
                            <option value="">All Priorities</option>
                            <option value="LOW">Low</option>
                            <option value="MEDIUM">Medium</option>
                            <option value="HIGH">High</option>
                        </select>
                    </div>

                </div>
            </section>

            {/* Complaints Table */}
            <section className="admin-complaints-table-section">

                <div className="admin-table-heading">
                    <div>
                        <h3>Complaint Records</h3>
                        <p>
                            {complaints.length} complaint(s) found
                        </p>
                    </div>
                </div>

                {loading ? (
                    <p className="admin-loading">Loading complaints...</p>
                ) : error ? (
                    <div className="error-message">
                        {error}
                        <button onClick={handleRefresh}>Try Again</button>
                    </div>
                ) : complaints.length === 0 ? (
                    <div className="empty-state">
                        <Search size={35} />
                        <h3>No complaints found</h3>
                        <p>Try changing your filters.</p>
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
                                <th>Assigned Staff</th>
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
                                        {complaint.assignedStaffId ?? "Unassigned"}
                                    </td>

                                    <td>
                                        <Link
                                            to={`/admin/complaints/${complaint.id}`}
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

export default AdminComplaints;