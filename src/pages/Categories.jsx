import { Link } from "react-router";
import categories from "@/data/categories";
import products from "@/data/products";
import SectionHeader from "@/componenets/SectionHeader";

export default function Categories() {
  return (
    <section className="w-full px-[clamp(16px,3vw,48px)] py-[clamp(28px,4vw,56px)]">
      <SectionHeader
        eyebrow="Aisles"
        title="All Categories"
        description="Pick a lane and explore products curated for everyday shopping."
        actionTo="/products"
        actionLabel="Back to Store"
      />

      <div className="mt-[clamp(22px,3vw,36px)] grid grid-cols-1 gap-[14px] sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(({ id, to, label, backdrop, icon }) => {
          const count = products[id]?.length ?? 0;
          return (
            <Link
              key={id}
              to={to}
              aria-label={`Shop ${label}`}
              className="group relative min-h-[220px] overflow-hidden rounded-[18px] border border-secondary/10"
            >
              <img
                src={backdrop}
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary/85 via-secondary/35 to-transparent" />
              <div className="relative flex h-full flex-col justify-end p-[18px] text-cream-white">
                <img
                  src={icon}
                  alt=""
                  className="mb-[10px] size-[40px] rounded-[10px] bg-cream-white/15 object-contain p-[6px]"
                />
                <h2 className="font-garamond text-[clamp(28px,2.8vw,36px)] leading-none">
                  {label}
                </h2>
                <p className="mt-[8px] font-Poppins text-[12px] tracking-[0.08em] text-cream-white/70 uppercase">
                  {count} products
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
