import { Bell, UserCircle } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Header = ({ title }) => {
    const { user } = useAuth();

    return (
        <header className="dashboard-header">

            <div className="header-title">
                <h1>{title}</h1>
                <p>Welcome back! Here's your CampusCare workspace.</p>
            </div>

            <div className="header-actions">
                <button className="notification-button" aria-label="Notifications">
                    <Bell size={21} />
                </button>

                <div className="header-user">
                    <UserCircle size={32} />

                    <div>
                        <h4>{user?.name}</h4>
                        <span>{user?.role}</span>
                    </div>
                </div>
            </div>

        </header>
    );
};

export default Header;