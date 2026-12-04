import {
    LayoutDashboard,
    ClipboardList,
    Users,
} from "lucide-react";

import DashboardLayout from "./DashboardLayout";

const AdminLayout = () => {

    const navItems = [
        {
            label: "Dashboard",
            path: "/admin",
            icon: LayoutDashboard,
            end: true,
        },
        {
            label: "All Complaints",
            path: "/admin/complaints",
            icon: ClipboardList,
        },
        {
            label: "Staff Management",
            path: "/admin/staff",
            icon: Users,
        },
    ];

    return (
        <DashboardLayout
            role="ADMIN"
            title="Admin Dashboard"
            navItems={navItems}
        />
    );
};

export default AdminLayout;