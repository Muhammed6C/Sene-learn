import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import LandingPage        from "./pages/LandingPage";
import LoginPage          from "./pages/LoginPage";
import RegisterPage       from "./pages/RegisterPage";
import DashboardEtudiant    from "./pages/DashboardEtudiant";
import CatalogueFormations  from "./pages/CatalogueFormations";
import LearningPlayer          from "./pages/LearningPlayer";
import AdminMasterDashboard    from "./pages/AdminMasterDashboard";
import ProtectedRoute          from "./components/ProtectedRoute";

const toastStyle = {
  background:    "rgba(255,255,255,0.92)",
  backdropFilter:"blur(14px)",
  border:        "1px solid rgba(37,99,235,0.18)",
  color:         "#021024",
  fontFamily:    "'Plus Jakarta Sans', sans-serif",
  borderRadius:  "14px",
  boxShadow:     "0 8px 32px rgba(37,99,235,0.10)",
};

export default function App() {
  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style:   toastStyle,
          success: { iconTheme: { primary: "#2563EB", secondary: "#fff" } },
          error:   { iconTheme: { primary: "#EF4444", secondary: "#fff" } },
          duration: 4000,
        }}
      />
      <Routes>
        <Route path="/"            element={<LandingPage  />} />
        <Route path="/connexion"   element={<LoginPage    />} />
        <Route path="/inscription" element={<RegisterPage />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute role="etudiant">
              <DashboardEtudiant />
            </ProtectedRoute>
          }
        />
        <Route
          path="/formations"
          element={
            <ProtectedRoute role="etudiant">
              <CatalogueFormations />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute role="admin_general">
              <AdminMasterDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/formation/:formationId/apprendre/:leconId?"
          element={
            <ProtectedRoute role="etudiant">
              <LearningPlayer />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
