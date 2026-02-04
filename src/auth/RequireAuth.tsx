import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "./AuthProvider";

export default function RequireAuth() {
  const { isLoading, isAuthed } = useAuth();

  if (isLoading) return <div style={{ padding: 24 }}>Loading...</div>;
  if (!isAuthed) return <Navigate to="/login" replace />;

  return <Outlet />;
}
