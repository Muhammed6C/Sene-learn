import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const token    = localStorage.getItem("senelearn_token");
  const location = useLocation();

  if (!token) {
    return <Navigate to="/connexion" state={{ from: location }} replace />;
  }

  if (role) {
    try {
      const payload = JSON.parse(atob(token.split(".")[0]));
      if (payload.role !== role) {
        return <Navigate to="/connexion" replace />;
      }
    } catch {
      return <Navigate to="/connexion" replace />;
    }
  }

  return children;
}
