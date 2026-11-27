import ProductCard from "@/componenets/ProductCards/ProductCard";
import { getDiscountedProducts } from "@/data/homeSections";
import { Link } from "react-router";

export default function DiscountedProducts() {
  const items = getDiscountedProducts(10);

  return (
    <section className="w-full bg-[color-mix(in_srgb,var(--primary)_16%,var(--background))] px-[clamp(16px,3vw,48px)] py-[clamp(36px,5vw,72px)]">
      <div className="mb-[clamp(22px,3vw,40px)] grid gap-[16px] overflow-hidden rounded-[18px] border border-secondary/10 bg-secondary text-primary md:grid-cols-[1.2fr_0.8fr]">
        <div className="p-[clamp(18px,2.4vw,28px)]">
          <p className="font-Poppins text-[11px] font-medium tracking-[0.16em] uppercase text-primary/55">
            Flash savings
          </p>
          <h2 className="mt-[8px] font-garamond text-[clamp(28px,3.2vw,40px)] leading-[1.05]">
            Latest Discounted Products
          </h2>
          <p className="mt-[10px] max-w-[46ch] font-Poppins text-[14px] font-light text-primary/65">
            Grab special deals before they end — markdowns across wear, pantry,
            audio, and more.
          </p>
        </div>
        <div className="flex items-end justify-start p-[clamp(18px,2.4vw,28px)] md:justify-end">
          <Link
            to="/products"
            className="inline-flex bg-primary px-[16px] py-[11px] font-Poppins text-[12px] font-semibold tracking-[0.12em] text-secondary uppercase transition-colors hover:bg-cream-white"
          >
            View All Deals
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-[14px] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {items.map((product) => (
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
