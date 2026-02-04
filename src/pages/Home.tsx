import { useEffect, useState } from "react";
import { apiListCarousels, type CarouselOut } from "../api/carusel.api";
import { apiListCategories, type CategoryOut } from "../api/categories.api";
import HeroCarousel from "../components/home/HeroCarusel";
import CategoriesRow from "../components/home/CategoriesRow";

export default function Home() {
  const [carousels, setCarousels] = useState<CarouselOut[]>([]);
  const [categories, setCategories] = useState<CategoryOut[]>([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      setErr("");
      try {
        const [c1, c2] = await Promise.all([apiListCarousels(), apiListCategories()]);
        setCarousels(c1);
        setCategories(c2);
      } catch (e: any) {
        setErr(e?.response?.data?.detail ?? "Failed to load home data");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) {
    return <div style={{ padding: "48px 0" }}>Loading...</div>;
  }

  if (err) {
    return (
      <div style={{ padding: "48px 0", color: "crimson" }}>
        {err}
      </div>
    );
  }

  return (
    <div>
      {/* HERO */}
      <HeroCarousel items={carousels} intervalMs={5000} />

      {/* CATEGORIES */}
      <CategoriesRow
        items={categories}
        selectedId={selectedCategoryId}
        onSelect={(id) => setSelectedCategoryId(id)}
      />

      {/* Keyingi qism: New Products + Best Selling (filter shu selectedCategoryId bilan ishlaydi) */}
      <div style={{ padding: "24px 0", color: "#666" }}>
        Products sections next… (New + Best Selling)
      </div>
    </div>
  );
}
