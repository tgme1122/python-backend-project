import { useState } from "react";

export default function Navbar() {
  const [active, setActive] = useState("Home");

  const links = ["Home", "Category", "Shop", "Blog", "Products"];

  return (
    <header className="navWrap">
      <div className="navInner">
        <div className="brand">
          <span className="brandStrong">SOB</span>
          <span className="brandLight">READY</span>
        </div>

        <nav className="navLinks">
          {links.map((l) => (
            <button
              key={l}
              className={`navLink ${active === l ? "active" : ""}`}
              onClick={() => setActive(l)}
              type="button"
            >
              {l}
            </button>
          ))}
        </nav>

        <div className="navActions">
          <button className="iconBtn" aria-label="Search" type="button">
            <IconSearch />
          </button>
          <button className="iconBtn" aria-label="Cart" type="button">
            <IconCart />
          </button>

          <div className="profile">
            <div className="avatar">M</div>
            <button className="caretBtn" aria-label="Open menu" type="button">
              <IconCaret />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

/* --- Minimal inline SVG icons (library gerekmez) --- */
function IconSearch() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M16.5 16.5 21 21"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconCart() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path
        d="M6 6h15l-1.5 9H7.5L6 6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M6 6 5 3H2"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M8.5 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM17.5 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

function IconCaret() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="m7 10 5 5 5-5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
