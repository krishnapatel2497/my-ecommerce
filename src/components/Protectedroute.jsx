import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const ProtectedRoute = ({ children, requiredRole }) => {
  const { currentUser } = useAuth();
  const location = useLocation();

  // Not logged in → login
  if (!currentUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Logged in but profile NOT completed yet → force complete-profile
  // (skip if already on that page to avoid redirect loop)
  if (
    !currentUser.profileCompleted &&
    location.pathname !== "/complete-profile"
  ) {
    return <Navigate to="/complete-profile" replace />;
  }

  // Wrong role → redirect customer to shop
  if (requiredRole && currentUser.role !== requiredRole) {
    return <Navigate to="/shop" replace />;
  }

  return children;
};
