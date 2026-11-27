import { useState } from "react";
import ProductCard from "@/componenets/ProductCards/ProductCard";
import SectionHeader from "@/componenets/SectionHeader";
import { getPopularProducts } from "@/data/homeSections";

const filters = [
  { id: "all", label: "All" },
  { id: "shirts", label: "Wear" },
  { id: "fruits", label: "Pantry" },
  { id: "toys", label: "Charms" },
  { id: "headphones", label: "Audio" },
];

const pantryCategories = new Set(["fruits", "vegetables", "dairy"]);
const wearCategories = new Set(["shirts", "sneakers"]);
const charmCategories = new Set(["toys", "jewelry", "keychains"]);

export default function PopularProducts() {
  const [activeFilter, setActiveFilter] = useState("all");
  const items = getPopularProducts(12);

  const visibleItems = items.filter((product) => {
    if (activeFilter === "all") return true;
    if (activeFilter === "shirts") return wearCategories.has(product.category);
    if (activeFilter === "fruits") return pantryCategories.has(product.category);
    if (activeFilter === "toys") return charmCategories.has(product.category);
    return product.category === activeFilter;
  });

  return (
    <section className="w-full border-y border-secondary/6 bg-[color-mix(in_srgb,var(--cream-white)_70%,var(--background))] px-[clamp(16px,3vw,48px)] py-[clamp(36px,5vw,72px)]">
      <SectionHeader
        eyebrow="This week"
        title="Popular Products for Daily Shopping"
        description="See all our popular products this week. Choose your daily needs from this list and unlock special offers with free shipping."
        actionTo="/products"
        actionLabel="Shop Popular"
      />

      <div className="mt-[18px] flex flex-wrap gap-[8px]">
        {filters.map((filter) => {
          const isActive = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`rounded-full px-[14px] py-[8px] font-Poppins text-[12px] font-medium tracking-[0.08em] uppercase transition-colors duration-150 ${
                isActive
                  ? "bg-secondary text-primary"
                  : "bg-cream-white text-secondary/70 hover:bg-secondary/10"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      <div className="mt-[clamp(20px,2.5vw,32px)] grid grid-cols-2 gap-[14px] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {visibleItems.map((product) => (
          <ProductCard
            key={`${product.category}-${product.id}`}
            category={product.category}
            productID={product.id}
            className="w-full rounded-[14px] bg-cream-white"
          />
        ))}
      </div>
    </section>
  );
}
