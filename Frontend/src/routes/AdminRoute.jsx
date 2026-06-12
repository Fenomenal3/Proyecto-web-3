import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function AdminRoute({ children }) {
  const {
    isAuthenticated,
    loading,
    rol,
  } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Cargando...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (rol !== "Administrador") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}

export default AdminRoute;