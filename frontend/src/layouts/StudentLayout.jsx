import { Home, PlusCircle, ClipboardList } from "lucide-react";
import DashboardLayout from "./DashboardLayout";

const navItems = [
    {
        label: "Dashboard",
        path: "/student",
        icon: Home,
        end: true,
    },
    {
        label: "Submit Complaint",
        path: "/student/submit",
        icon: PlusCircle,
    },
    {
        label: "My Complaints",
        path: "/student/complaints",
        icon: ClipboardList,
    },
];

const StudentLayout = () => {
    return (
        <DashboardLayout
            role="STUDENT"
            title="Student Dashboard"
            navItems={navItems}
        />
    );
};

export default StudentLayout;