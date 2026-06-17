import React, { useContext } from "react";

import { Navigate } from "react-router-dom";

import { AuthContext } from "../../contexts/AuthContext";

const AdminRoute = ({ children }) => {
  const {
    user,
    isAuthenticated,
    loading,
  } = useContext(AuthContext);

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        Loading...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (user?.role !== "admin") {
    return <Navigate to="/" />;
  }

  return children;
};

export default AdminRoute;