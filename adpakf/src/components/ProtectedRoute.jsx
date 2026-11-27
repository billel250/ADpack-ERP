import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ allowedRoles }) => {
  const userString = localStorage.getItem("user");
  const token = localStorage.getItem("token");

  if (!token || !userString) {
    return <Navigate to="/login" replace />;
  }

  try {
    const user = JSON.parse(userString);

    if (allowedRoles && !allowedRoles.includes(user.role)) {
      // User doesn't have required role, redirect to dashboard home
      return <Navigate to="/dashboard" replace />;
    }

    return <Outlet />;
  } catch (error) {
    // If JSON parsing fails or user is corrupted
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    return <Navigate to="/login" replace />;
  }
};

export default ProtectedRoute;
