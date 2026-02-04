import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthProvider";

export default function RequireAdmin() {
  const { isLoading, isAuthed, isAdmin } = useAuth();

  if (isLoading) return <div style={{ padding: 24 }}>Loading...</div>;
  if (!isAuthed) return <Navigate to="/login" replace />;
  if (!isAdmin) return <Navigate to="/" replace />;

  return <Outlet />;
}
