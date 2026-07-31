import { BrowserRouter, Routes, Route } from "react-router-dom";

// Layouts
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import AuthLayout from "../components/auth/AuthLayout";

// Landing Pages
import Home from "../pages/Home";
import Features from "../pages/Features";
import Architecture from "../pages/Architecture";
import AuditEngine from "../pages/AuditEngine";
import Documentation from "../pages/Documentation";
import Contact from "../pages/Contact";
import NotFound from "../pages/NotFound";

// Authentication
import Login from "../pages/auth/Login";
import ForgotPassword from "../pages/auth/ForgotPassword";

// Dashboard Pages
import Dashboard from "../pages/dashboard/Dashboard";
import Patients from "../pages/patients/Patients";

import Appointments from "../pages/dashboard/Appointments";
import Laboratory from "../pages/dashboard/Laboratory";
import Pharmacy from "../pages/dashboard/Pharmacy";
import Claims from "../pages/dashboard/Claims";
import Billing from "../pages/dashboard/Billing";
import AuditLogs from "../pages/dashboard/AuditLogs";
import Reports from "../pages/dashboard/Reports";
import Settings from "../pages/dashboard/Settings";
import Doctors from "../pages/dashboard/Doctors";
import DoctorProfile from "../pages/dashboard/DoctorProfile";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* ================= Landing Website ================= */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/features" element={<Features />} />
          <Route path="/architecture" element={<Architecture />} />
          <Route path="/audit-engine" element={<AuditEngine />} />
          <Route path="/documentation" element={<Documentation />} />
          <Route path="/contact" element={<Contact />} />
        </Route>

        {/* ================= Authentication ================= */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />
        </Route>

        {/* ================= Hospital Dashboard ================= */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/doctor/:id" element={<DoctorProfile/>} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/doctors"  element={<Doctors/>} />
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/laboratory" element={<Laboratory />} />
          <Route path="/pharmacy" element={<Pharmacy />} />
          <Route path="/claims" element={<Claims />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/audit" element={<AuditLogs />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
        </Route>

        {/* ================= 404 ================= */}
        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;