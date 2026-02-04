import type { CategoryOut } from "../../api/categories.api";

function iconFor(name: string) {
  const n = name.toLowerCase();
  if (n.includes("fruit")) return "🍊";
  if (n.includes("veget")) return "🥦";
  if (n.includes("meat")) return "🥩";
  if (n.includes("pasta")) return "🍝";
  if (n.includes("sweet") || n.includes("cake")) return "🧁";
  if (n.includes("drink")) return "🥤";
  if (n.includes("pizza")) return "🍕";
  if (n.includes("burger")) return "🍔";
  if (n.includes("hot")) return "🌭";
  return "🍽️";
}

export default function CategoriesRow({
  items,
  onSelect,
  selectedId,
}: {
  items: CategoryOut[];
  onSelect: (categoryId: number | null) => void;
  selectedId: number | null;
}) {
  return (
    <section style={{ padding: "10px 0 34px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${Math.min(items.length, 7)}, minmax(0, 1fr))`,
          gap: 14,
        }}
      >
        {items.slice(0, 7).map((c) => {
          const active = selectedId === c.id;
          return (
            <button
              key={c.id}
              onClick={() => onSelect(active ? null : c.id)}
              style={{
                border: "none",
                background: "transparent",
                cursor: "pointer",
                padding: 10,
              }}
            >
              <div
                style={{
                  width: 78,
                  height: 78,
                  borderRadius: 999,
                  background: "#fff",
                  border: active ? "2px solid #ef4444" : "1px solid #eee",
                  display: "grid",
                  placeItems: "center",
                  margin: "0 auto",
                  boxShadow: "0 10px 20px rgba(0,0,0,0.06)",
                }}
              >
                <div style={{ fontSize: 30 }}>{iconFor(c.name)}</div>
              </div>
              <div style={{ marginTop: 10, color: "#111", fontWeight: 600, textAlign: "center" }}>
                {c.name}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
