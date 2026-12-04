import { useEffect, useState } from "react";
import {
    FileText,
    Clock,
    CheckCircle,
    AlertCircle,
    Users,
    RefreshCw,
} from "lucide-react";
import api from "../../services/api";

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchDashboard = async () => {
        try {
            setError("");
            const response = await api.get("/admin/dashboard");
            setStats(response.data);
        } catch (err) {
            setError("Unable to load dashboard statistics.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDashboard();
    }, []);

    const statCards = [
        {
            label: "Total Complaints",
            value: stats?.totalComplaints,
            icon: FileText,
            color: "blue",
        },
        {
            label: "Submitted",
            value: stats?.submittedComplaints,
            icon: AlertCircle,
            color: "orange",
        },
        {
            label: "Assigned",
            value: stats?.assignedComplaints,
            icon: Users,
            color: "purple",
        },
        {
            label: "In Progress",
            value: stats?.inProgressComplaints,
            icon: Clock,
            color: "blue",
        },
        {
            label: "Resolved",
            value: stats?.resolvedComplaints,
            icon: CheckCircle,
            color: "green",
        },
    ];

    return (
        <div className="admin-dashboard">

            <div className="admin-welcome-section">
                <div>
                    <h2>Welcome, Administrator!</h2>
                    <p>
                        Monitor campus complaints, manage assignments,
                        and track resolution progress.
                    </p>
                </div>
            </div>

            <div className="admin-overview-section">
                <div className="section-heading">
                    <div>
                        <h3>Dashboard Overview</h3>
                        <p>Current complaint management statistics.</p>
                    </div>

                    <button
                        className="staff-refresh-button"
                        onClick={() => {
                            setLoading(true);
                            fetchDashboard();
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
                        <button onClick={fetchDashboard}>Try Again</button>
                    </div>
                )}

                <div className="admin-stats-grid">
                    {statCards.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div className="admin-stat-card" key={stat.label}>
                                <div className={`admin-stat-icon ${stat.color}`}>
                                    <Icon size={23} />
                                </div>

                                <div>
                                    <p>{stat.label}</p>
                                    <h3>
                                        {loading ? "..." : stat.value ?? 0}
                                    </h3>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

        </div>
    );
};

export default AdminDashboard;