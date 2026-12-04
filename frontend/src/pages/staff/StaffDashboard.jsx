import { useCallback, useEffect, useState } from "react";
import {
    ClipboardList,
    Clock,
    CheckCircle,
    AlertCircle,
    ArrowRight,
    RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const StaffDashboard = () => {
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
            setError("Unable to load dashboard statistics.");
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
            label: "Assigned Complaints",
            value: complaints.length,
            icon: ClipboardList,
            color: "blue",
        },
        {
            label: "In Progress",
            value: complaints.filter(
                (c) => c.status === "IN_PROGRESS"
            ).length,
            icon: Clock,
            color: "orange",
        },
        {
            label: "Resolved",
            value: complaints.filter(
                (c) => c.status === "RESOLVED"
            ).length,
            icon: CheckCircle,
            color: "green",
        },
    ];

    return (
        <div className="staff-dashboard">

            <div className="staff-welcome-section">
                <div>
                    <h2>Welcome, Staff Member!</h2>
                    <p>
                        Track your assigned complaints and help keep
                        the campus running smoothly.
                    </p>
                </div>

                <div className="staff-welcome-icon">
                    <ClipboardList size={42} />
                </div>
            </div>

            <div className="staff-dashboard-heading">
                <div>
                    <h3>Dashboard Overview</h3>
                    <p>Here's a summary of your assigned work.</p>
                </div>

                <button
                    className="staff-refresh-button"
                    onClick={handleRefresh}
                    disabled={refreshing}
                >
                    <RefreshCw
                        size={16}
                        className={refreshing ? "spin" : ""}
                    />
                    Refresh
                </button>
            </div>

            {error && (
                <div className="error-message">
                    {error}
                    <button onClick={handleRefresh}>Try Again</button>
                </div>
            )}

            <div className="staff-stats-grid">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div className="staff-stat-card" key={stat.label}>
                            <div className={`staff-stat-icon ${stat.color}`}>
                                <Icon size={22} />
                            </div>

                            <div className="staff-stat-info">
                                <p>{stat.label}</p>
                                <h3>
                                    {loading ? "..." : stat.value}
                                </h3>
                            </div>
                        </div>
                    );
                })}
            </div>

            <section className="staff-quick-actions">
                <h3>Quick Actions</h3>

                <Link
                    to="/staff/complaints"
                    className="staff-action-card"
                >
                    <div>
                        <ClipboardList size={23} />
                        <h4>View Assigned Complaints</h4>
                        <p>Review and update complaints assigned to you.</p>
                    </div>

                    <ArrowRight size={20} />
                </Link>
            </section>

            <section className="staff-info-section">
                <div className="staff-info-icon">
                    <AlertCircle size={22} />
                </div>

                <div>
                    <h3>Stay Updated</h3>
                    <p>
                        Keep track of complaint status and update
                        complaints as you work towards resolving them.
                    </p>
                </div>
            </section>

        </div>
    );
};

export default StaffDashboard;