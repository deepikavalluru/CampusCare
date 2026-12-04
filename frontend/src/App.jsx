import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import "./App.css";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ProtectedRoute from "./components/ProtectedRoute";

import StudentLayout from "./layouts/StudentLayout";
import StudentDashboard from "./pages/student/StudentDashboard";
import SubmitComplaint from "./pages/student/SubmitComplaint";
import MyComplaints from "./pages/student/MyComplaints";
import ComplaintDetails from "./pages/student/ComplaintDetails";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminComplaints from "./pages/admin/AdminComplaints";
import StaffManagement from "./pages/admin/StaffManagement";

import AdminLayout from "./layouts/AdminLayout";

import AdminComplaintDetails from "./pages/admin/AdminComplaintDetails";

import StaffLayout from "./layouts/StaffLayout";
import StaffDashboard from "./pages/staff/StaffDashboard";
import AssignedComplaints from "./pages/staff/AssignedComplaints";
import StaffComplaintDetails from "./pages/staff/StaffComplaintDetails";

function Unauthorized() {
    return <h1>403 - Unauthorized Access</h1>;
}

function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Navigate to="/login" replace />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/unauthorized" element={<Unauthorized />} />

                {/* Student Routes */}
                <Route element={<ProtectedRoute allowedRoles={["STUDENT"]} />}>
                    <Route path="/student" element={<StudentLayout />}>
                        <Route index element={<StudentDashboard />} />
                        <Route path="submit" element={<SubmitComplaint />} />
                        <Route path="complaints" element={<MyComplaints />} />
                        <Route
                            path="complaints/:id"
                            element={<ComplaintDetails />}
                        />
                    </Route>
                </Route>

                {/* Admin Routes */}
                <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
                    <Route path="/admin" element={<AdminLayout />}>
                        <Route index element={<AdminDashboard />} />
                        <Route path="complaints" element={<AdminComplaints />} />
                        <Route path="staff" element={<StaffManagement />} />
                        <Route
                            path="complaints/:id"
                            element={<AdminComplaintDetails />}
                        />
                    </Route>
                </Route>

                {/* Staff Routes */}
                <Route element={<ProtectedRoute allowedRoles={["STAFF"]} />}>
                    <Route path="/staff" element={<StaffLayout />}>
                        <Route index element={<StaffDashboard />} />
                        <Route path="complaints" element={<AssignedComplaints />} />
                        <Route path="complaints/:id" element={<StaffComplaintDetails />} />
                    </Route>
                </Route>

                <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;