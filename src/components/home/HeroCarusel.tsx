import { useEffect, useState } from "react";
import type { CarouselOut } from "../../api/carusel.api";
import { toMediaUrl } from "../../utils/utils";

export default function HeroCarousel({
  items,
  intervalMs = 5000,
}: {
  items: CarouselOut[];
  intervalMs?: number;
}) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeItems = items ?? [];
  const active = safeItems[idx];

  useEffect(() => {
    if (!safeItems.length) return;
    if (paused) return; 

    const t = setInterval(() => {
      setIdx((p) => (p + 1) % safeItems.length);
    }, intervalMs);

    return () => clearInterval(t);
  }, [safeItems.length, intervalMs, paused]);

  useEffect(() => {
    if (idx >= safeItems.length) setIdx(0);
  }, [idx, safeItems.length]);

  if (!safeItems.length) return null;
  console.log(toMediaUrl(active.img));

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      style={{
        padding: "64px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.1fr 0.9fr",
          alignItems: "center",
          gap: 24,
          minHeight: 420,
        }}
      >
        {/* Left text */}
        <div>
          <div style={{ fontSize: 56, fontWeight: 800, lineHeight: 1.05, color: "#111" }}>
            {active.title1}
          </div>
          <div style={{ fontSize: 56, fontWeight: 900, lineHeight: 1.05, color: "#ef4444", marginTop: 8 }}>
            {active.title2}
          </div>

          <p style={{ marginTop: 18, color: "#6b7280", maxWidth: 520, fontSize: 16, lineHeight: 1.6 }}>
            {active.description ?? ""}
          </p>

          <div style={{ display: "flex", gap: 14, marginTop: 22 }}>
            <button style={btnPrimary}>Buy Now</button>
            <button style={btnOutline}>
              See More <span style={{ marginLeft: 8 }}>→</span>
            </button>
          </div>
        </div>

        {/* Right image */}
        <div style={{ display: "flex", justifyContent: "center" }}>
          <img
            src={toMediaUrl(active.img)}

            alt={"#"}
            style={{
              width: "min(520px, 100%)",
              maxHeight: 360,
              objectFit: "contain",
              filter: "drop-shadow(0 18px 30px rgba(0,0,0,0.15))",
            }}
          />
          
        </div>
      </div>

      {/* Dots */}
      <div style={{ display: "flex", justifyContent: "center", gap: 8, marginTop: 24 }}>
        {safeItems.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            aria-label={`Slide ${i + 1}`}
            style={{
              width: 8,
              height: 8,
              borderRadius: 999,
              border: "none",
              cursor: "pointer",
              background: i === idx ? "#111" : "#d1d5db",
            }}
          />
        ))}
      </div>
    </section>
  );
}

const btnPrimary: React.CSSProperties = {
  background: "#ef4444",
  color: "#fff",
  border: "none",
  borderRadius: 999,
  padding: "12px 26px",
  fontWeight: 800,
  cursor: "pointer",
  boxShadow: "0 14px 26px rgba(239,68,68,0.25)",
};

const btnOutline: React.CSSProperties = {
  background: "transparent",
  color: "#ef4444",
  border: "2px solid #ef4444",
  borderRadius: 999,
  padding: "10px 26px",
  fontWeight: 800,
  cursor: "pointer",
};
