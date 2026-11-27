import { Link } from "react-router";
import ProductCard from "@/componenets/ProductCards/ProductCard";
import SectionHeader from "@/componenets/SectionHeader";
import categories from "@/data/categories";
import { getDiscountedProducts, getPopularProducts } from "@/data/homeSections";

export default function Products() {
  const popular = getPopularProducts(10);
  const discounted = getDiscountedProducts(5);

  return (
    <section className="w-full px-[clamp(16px,3vw,48px)] py-[clamp(28px,4vw,56px)]">
      <SectionHeader
        eyebrow="Full catalog"
        title="Store"
        description="Browse popular picks, active deals, and jump into any aisle."
      />

      <div className="mt-[22px] flex gap-[10px] overflow-x-auto pb-[4px] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={category.to}
            className="inline-flex shrink-0 items-center gap-[8px] rounded-full border border-secondary/12 bg-cream-white px-[12px] py-[8px] font-Poppins text-[12px] text-secondary transition-colors hover:bg-secondary hover:text-primary"
          >
            <img
              src={category.icon}
              alt=""
              className="size-[18px] object-contain"
            />
            {category.label}
          </Link>
        ))}
      </div>

      <div className="mt-[clamp(28px,4vw,48px)]">
        <SectionHeader
          title="Popular right now"
          actionTo="/products/categories"
          actionLabel="Shop Aisles"
        />
        <div className="mt-[18px] grid grid-cols-2 gap-[14px] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {popular.map((product) => (
            <ProductCard
              key={`${product.category}-${product.id}`}
              category={product.category}
              productID={product.id}
              className="w-full rounded-[14px] bg-cream-white"
            />
          ))}
        </div>
      </div>

      <div className="mt-[clamp(36px,5vw,64px)] rounded-[18px] bg-[color-mix(in_srgb,var(--primary)_16%,var(--background))] px-[clamp(14px,2vw,24px)] py-[clamp(20px,3vw,32px)]">
        <SectionHeader
          title="On sale"
          description="Current markdowns across the store."
          actionTo="/products/categories"
          actionLabel="View Categories"
        />
        <div className="mt-[18px] grid grid-cols-2 gap-[14px] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {discounted.map((product) => (
            <ProductCard
              key={`${product.category}-${product.id}`}
              category={product.category}
              productID={product.id}
              className="w-full rounded-[14px] bg-cream-white"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
