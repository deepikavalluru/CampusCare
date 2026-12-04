import { useCallback, useEffect, useState } from "react";
import {
    Users,
    UserPlus,
    RefreshCw,
    Mail,
} from "lucide-react";

import api from "../../services/api";

const initialForm = {
    name: "",
    email: "",
    password: "",
};

const StaffManagement = () => {
    const [staff, setStaff] = useState([]);
    const [formData, setFormData] = useState(initialForm);

    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const fetchStaff = useCallback(async () => {
        try {
            setError("");

            const response = await api.get("/admin/staff");
            setStaff(response.data);
        } catch (err) {
            setError("Unable to load staff members.");
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchStaff();
    }, [fetchStaff]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setMessage("");
        setSubmitting(true);

        try {
            await api.post("/admin/staff", formData);

            setMessage("Staff account created successfully!");
            setFormData(initialForm);

            await fetchStaff();
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to create staff account."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleRefresh = async () => {
        setLoading(true);
        await fetchStaff();
    };

    return (
        <div className="staff-management-page">

            {/* Page Heading */}
            <div className="page-heading">
                <div>
                    <h2>Staff Management</h2>
                    <p>
                        Create and manage staff accounts responsible
                        for resolving campus complaints.
                    </p>
                </div>

                <button
                    className="refresh-button"
                    onClick={handleRefresh}
                    disabled={loading}
                >
                    <RefreshCw size={17} />
                    Refresh
                </button>
            </div>

            {/* Create Staff Form */}
            <section className="staff-form-card">

                <div className="staff-section-heading">
                    <div className="staff-heading-icon">
                        <UserPlus size={22} />
                    </div>

                    <div>
                        <h3>Create Staff Account</h3>
                        <p>Add a new staff member to CampusCare.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="staff-form-grid">

                        <div className="form-group">
                            <label htmlFor="name">Full Name *</label>

                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter staff name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email Address *</label>

                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter email address"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="password">Password *</label>

                            <input
                                id="password"
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create a password"
                                minLength={8}
                                required
                            />
                        </div>

                    </div>

                    {message && (
                        <div className="success-message">
                            {message}
                        </div>
                    )}

                    {error && (
                        <div className="error-message">
                            {error}
                        </div>
                    )}

                    <div className="staff-form-actions">
                        <button
                            type="submit"
                            className="submit-button"
                            disabled={submitting}
                        >
                            <UserPlus size={17} />
                            {submitting
                                ? "Creating Account..."
                                : "Create Staff Account"}
                        </button>
                    </div>

                </form>
            </section>

            {/* Staff List */}
            <section className="staff-list-section">

                <div className="staff-list-heading">
                    <div>
                        <h3>Registered Staff</h3>
                        <p>
                            {staff.length} staff member(s)
                        </p>
                    </div>

                    <div className="staff-count-icon">
                        <Users size={22} />
                    </div>
                </div>

                {loading ? (
                    <p className="admin-loading">Loading staff members...</p>
                ) : error && staff.length === 0 ? (
                    <div className="error-message">{error}</div>
                ) : staff.length === 0 ? (
                    <div className="empty-state">
                        <Users size={35} />
                        <h3>No staff members found</h3>
                        <p>Create your first staff account above.</p>
                    </div>
                ) : (
                    <div className="staff-table-container">
                        <table className="staff-table">

                            <thead>
                            <tr>
                                <th>Staff Member</th>
                                <th>Email Address</th>
                                <th>Role</th>
                            </tr>
                            </thead>

                            <tbody>
                            {staff.map((member) => (
                                <tr key={member.userId ?? member.id ?? member.email}>
                                    <td>
                                        <div className="staff-name-cell">
                                            <div className="staff-avatar">
                                                {member.name?.charAt(0).toUpperCase()}
                                            </div>

                                            <strong>{member.name}</strong>
                                        </div>
                                    </td>

                                    <td>
                                            <span className="staff-email">
                                                <Mail size={15} />
                                                {member.email}
                                            </span>
                                    </td>

                                    <td>
                                            <span className="staff-role-badge">
                                                {member.role}
                                            </span>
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

export default StaffManagement;