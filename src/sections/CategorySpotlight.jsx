import ProductCard from "@/componenets/ProductCards/ProductCard";
import SectionHeader from "@/componenets/SectionHeader";
import categories from "@/data/categories";
import { getCategoryProducts } from "@/data/homeSections";
import { Link } from "react-router";

export default function CategorySpotlight({
  categoryId,
  title,
  description,
  limit = 6,
}) {
  const category = categories.find((item) => item.id === categoryId);
  if (!category) return null;

  const items = getCategoryProducts(categoryId, limit);
  const heading = title ?? category.label;

  return (
    <section className="w-full px-[clamp(16px,3vw,48px)] py-[clamp(36px,5vw,72px)]">
      <SectionHeader
        title={heading}
        description={description}
        actionTo={category.to}
        actionLabel="View All"
      />

      <div className="mt-[clamp(22px,3vw,40px)] grid grid-cols-2 gap-[14px] md:grid-cols-3 lg:grid-cols-4">
        <Link
          to={category.to}
          className="relative col-span-2 min-h-[240px] overflow-hidden rounded-[16px] bg-cover bg-center md:col-span-1 md:row-span-2 md:min-h-full"
          style={{
            backgroundImage: `linear-gradient(180deg, transparent 18%, color-mix(in srgb, var(--charcoal-black) 74%, transparent) 100%), url("${category.backdrop}")`,
          }}
        >
          <div className="absolute inset-x-0 bottom-0 p-[20px] text-cream-white">
            <img
              src={category.icon}
              alt=""
              className="mb-[12px] size-[42px] rounded-[10px] bg-cream-white/15 object-contain p-[7px]"
            />
            <p className="font-Poppins text-[11px] tracking-[0.14em] uppercase text-cream-white/70">
              Collection
            </p>
            <h3 className="mt-[6px] font-garamond text-[clamp(26px,2.6vw,36px)] leading-none">
              {heading}
            </h3>
          </div>
        </Link>

        {items.map((product) => (
          <ProductCard
            key={product.id}
            category={categoryId}
            productID={product.id}
            className="w-full rounded-[14px] bg-cream-white"
          />
        ))}
      </div>
    </section>
  );
}
