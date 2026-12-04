import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

const DashboardLayout = ({ role, title, navItems }) => {
    return (
        <div className="dashboard-layout">

            <Sidebar role={role} navItems={navItems} />

            <main className="dashboard-main">
                <Header title={title} />

                <div className="dashboard-content">
                    <Outlet />
                </div>
            </main>

        </div>
    );
};

export default DashboardLayout;