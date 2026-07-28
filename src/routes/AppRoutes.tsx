import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import AuthLayout from "../components/auth/AuthLayout";

import Home from "../pages/Home";
import Features from "../pages/Features";
import AuditEngine from "../pages/AuditEngine";
import Architecture from "../pages/Architecture";
import Documentation from "../pages/Documentation";
import Contact from "../pages/Contact";

// Authentication
import Login from "../pages/auth/Login";
import ForgotPassword from "../pages/auth/ForgotPassword";
import Dashboard from "../pages/dashboard/Dashboard";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
  <Route path="/" element={<Home />} />
  <Route path="/features" element={<Features />} />
  <Route path="/architecture" element={<Architecture />} />
  <Route path="/audit-engine" element={<AuditEngine />} />
  <Route path="/documentation" element={<Documentation />} />
  <Route path="/contact" element={<Contact />} />
</Route>

        {/* Landing */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
        </Route>

        {/* Authentication */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />
        </Route>

        {/* Dashboard */}
        <Route element={<DashboardLayout />}>
          <Route
            path="/dashboard"
            element={<Dashboard />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;