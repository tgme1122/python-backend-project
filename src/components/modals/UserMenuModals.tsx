import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthProvider";

export default function UserMenuModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { user, isAdmin, logout } = useAuth();
  const nav = useNavigate();

  if (!open) return null;

  const onLogout = async () => {
    await logout();
    onClose();
    nav("/", { replace: true });
  };

  return (
    <div
      onMouseDown={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.25)",
        zIndex: 100,
        display: "grid",
        placeItems: "center",
        padding: 16,
      }}
    >
      <div
        onMouseDown={(e) => e.stopPropagation()}
        style={{
          width: "min(420px, 100%)",
          borderRadius: 16,
          background: "#fff",
          boxShadow: "0 20px 60px rgba(0,0,0,0.18)",
          padding: 18,
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
          <div style={{ fontWeight: 800, fontSize: 18 }}>Account</div>
          <button
            onClick={onClose}
            style={{ border: "none", background: "transparent", cursor: "pointer", fontSize: 18 }}
          >
            ✕
          </button>
        </div>

        <div style={{ marginTop: 12, borderTop: "1px solid #f1f1f1", paddingTop: 12 }}>
          {!user ? (
            <>
              <p style={{ color: "#666", margin: "0 0 12px" }}>
                You are not logged in.
              </p>
              <LinkBtn to="/login" onClick={onClose}>
                Login
              </LinkBtn>
            </>
          ) : (
            <>
              <div style={{ marginBottom: 10 }}>
                <div style={{ fontWeight: 700 }}>{user.name}</div>
                <div style={{ color: "#666", fontSize: 14 }}>{user.email}</div>
              </div>

              {isAdmin ? (
                <LinkBtn to="/admin" onClick={onClose}>
                  Admin Panel
                </LinkBtn>
              ) : null}

              <button
                onClick={onLogout}
                style={{
                  width: "100%",
                  marginTop: 10,
                  padding: "10px 12px",
                  borderRadius: 12,
                  border: "1px solid #eee",
                  background: "#fff",
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function LinkBtn({
  to,
  children,
  onClick,
}: {
  to: string;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      to={to}
      onClick={onClick}
      style={{
        display: "block",
        width: "100%",
        textAlign: "center",
        textDecoration: "none",
        padding: "10px 12px",
        borderRadius: 12,
        background: "#ef4444",
        color: "#fff",
        fontWeight: 700,
      }}
    >
      {children}
    </Link>
  );
}
