import { useState } from "react";
import { FileText, MapPin, Send, AlertCircle } from "lucide-react";
import api from "../../services/api";

const categories = [
    "ELECTRICAL",
    "WATER_SANITATION",
    "NETWORK_WIFI",
    "LAB_EQUIPMENT",
    "CLASSROOM",
    "HOSTEL",
    "LIBRARY",
    "OTHER",
];

const initialFormData = {
    title: "",
    description: "",
    category: "",
    building: "",
    room: "",
};

const SubmitComplaint = () => {
    const [formData, setFormData] = useState(initialFormData);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");
        setError("");
        setLoading(true);

        try {
            await api.post("/complaints", formData);

            setMessage("Complaint submitted successfully!");
            setFormData(initialFormData);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Failed to submit complaint. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="submit-complaint-page">

            <div className="page-heading">
                <h2>Submit a Complaint</h2>
                <p>
                    Help us improve your campus by reporting issues.
                    Provide accurate details so we can resolve them quickly.
                </p>
            </div>

            <div className="complaint-form-card">

                <div className="form-card-heading">
                    <div className="form-heading-icon">
                        <FileText size={23} />
                    </div>

                    <div>
                        <h3>Complaint Details</h3>
                        <p>Fields marked with * are required.</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label htmlFor="title">Complaint Title *</label>

                        <input
                            id="title"
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="e.g. Projector not working in classroom"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">Description *</label>

                        <textarea
                            id="description"
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Describe the issue, when it occurred, and any other relevant details..."
                            rows={5}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="category">Complaint Category *</label>

                        <select
                            id="category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select a category</option>

                            {categories.map((category) => (
                                <option key={category} value={category}>
                                    {category.replaceAll("_", " ")}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-divider"></div>

                    <div className="location-heading">
                        <MapPin size={19} />
                        <h3>Location Details</h3>
                    </div>

                    <div className="form-row">

                        <div className="form-group">
                            <label htmlFor="building">Building *</label>

                            <input
                                id="building"
                                type="text"
                                name="building"
                                value={formData.building}
                                onChange={handleChange}
                                placeholder="Enter building name"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="room">Room Number</label>

                            <input
                                id="room"
                                type="text"
                                name="room"
                                value={formData.room}
                                onChange={handleChange}
                                placeholder="Enter room number (optional)"
                            />
                        </div>

                    </div>

                    {message && (
                        <div className="success-message">
                            <span>{message}</span>
                        </div>
                    )}

                    {error && (
                        <div className="error-message">
                            <AlertCircle size={18} />
                            <span>{error}</span>
                        </div>
                    )}

                    <div className="form-submit-section">
                        <button
                            type="submit"
                            className="submit-button"
                            disabled={loading}
                        >
                            <Send size={17} />
                            {loading ? "Submitting..." : "Submit Complaint"}
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default SubmitComplaint;