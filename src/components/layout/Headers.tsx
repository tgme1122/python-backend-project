import { Link, NavLink } from "react-router-dom";
import { Search, ShoppingCart, User } from "lucide-react";
import { useState } from "react";
import UserMenuModal from "../modals/UserMenuModals";

const navItems = [
  { to: "/", label: "Home" },
  { to: "/category", label: "Category" },
  { to: "/shop", label: "Shop" },
  { to: "/blog", label: "Blog" },
  { to: "/products", label: "Products" },
];

export default function Header() {
  const [openUser, setOpenUser] = useState(false);

  return (
    <header
      style={{
        height: 76,
        borderBottom: "1px solid #eee",
        background: "#fff",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        {/* Logo */}
        <Link to="/" style={{ textDecoration: "none", color: "#111" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span style={{ fontWeight: 800, color: "#e11d48", fontSize: 22 }}>SOB</span>
            <span style={{ fontWeight: 700, color: "#888", fontSize: 22 }}>READY</span>
          </div>
        </Link>

        {/* Nav */}
        <nav style={{ display: "flex", alignItems: "center", gap: 18 }}>
          {navItems.map((it) => (
            <NavLink
              key={it.to}
              to={it.to}
              style={({ isActive }) => ({
                textDecoration: "none",
                color: isActive ? "#111" : "#666",
                fontWeight: 500,
              })}
            >
              {it.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <IconBtn ariaLabel="Search">
            <Search size={18} />
          </IconBtn>

          <IconBtn ariaLabel="Cart">
            <div style={{ position: "relative" }}>
              <ShoppingCart size={18} />
              <span
                style={{
                  position: "absolute",
                  top: -8,
                  right: -10,
                  background: "#ef4444",
                  color: "#fff",
                  fontSize: 11,
                  width: 18,
                  height: 18,
                  borderRadius: 999,
                  display: "grid",
                  placeItems: "center",
                }}
              >
                1
              </span>
            </div>
          </IconBtn>

          <IconBtn ariaLabel="User" onClick={() => setOpenUser(true)}>
            <User size={18} />
          </IconBtn>
        </div>
      </div>

      <UserMenuModal open={openUser} onClose={() => setOpenUser(false)} />
    </header>
  );
}

function IconBtn({
  children,
  onClick,
  ariaLabel,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  ariaLabel: string;
}) {
  return (
    <button
      aria-label={ariaLabel}
      onClick={onClick}
      style={{
        width: 44,
        height: 44,
        borderRadius: 999,
        border: "1px solid #eee",
        background: "#fff",
        cursor: "pointer",
        display: "grid",
        placeItems: "center",
      }}
    >
      {children}
    </button>
  );
}
