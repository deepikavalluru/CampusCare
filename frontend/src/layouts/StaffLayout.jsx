import {
    LayoutDashboard,
    ClipboardList,
} from "lucide-react";

import DashboardLayout from "./DashboardLayout";

const StaffLayout = () => {

    const navItems = [
        {
            label: "Dashboard",
            path: "/staff",
            icon: LayoutDashboard,
            end: true,
        },
        {
            label: "Assigned Complaints",
            path: "/staff/complaints",
            icon: ClipboardList,
        },
    ];

    return (
        <DashboardLayout
            role="STAFF"
            title="Staff Dashboard"
            navItems={navItems}
        />
    );
};

export default StaffLayout;