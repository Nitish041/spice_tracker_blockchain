import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function RoleGuard({ children, allowedRoles }) {
  const { user, ready } = useAuth();

  if (!ready) {
    return <div className="card">Checking your session...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default RoleGuard;
