import { Navigate, Outlet } from "react-router-dom";

import { useAuth } from "../contexts/useAuth";

function ProtectedRoute() {

  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <h2>Loading...</h2>;
  }

  if (!user) {
    return <Navigate to="/login" />;
  }

  return <Outlet />;
}

export default ProtectedRoute;