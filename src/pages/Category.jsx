import { Link, useParams } from "react-router";
import products from "@/data/products";
import categories from "@/data/categories";
import ProductCard from "@/componenets/ProductCards/ProductCard";
import SectionHeader from "@/componenets/SectionHeader";

export default function Category() {
  const params = useParams();
  const category = params.category;
  const categoryDetails = categories.find(({ id }) => id === category);
  const productsInCategory = products[category] || null;

  if (!productsInCategory) {
    return (
      <section className="flex min-h-[50vh] flex-col items-center justify-center gap-[14px] px-[24px] text-center">
        <h1 className="font-garamond text-[clamp(32px,4vw,48px)]">
          Category not found
        </h1>
        <p className="font-Poppins text-[14px] text-secondary/60">
          We couldn’t find “{category}”.
        </p>
        <Link
          to="/products/categories"
          className="bg-secondary px-[16px] py-[11px] font-Poppins text-[12px] font-semibold tracking-[0.12em] text-primary uppercase"
        >
          Browse Categories
        </Link>
      </section>
    );
  }

  return (
    <section className="w-full px-[clamp(16px,3vw,48px)] py-[clamp(28px,4vw,56px)]">
      <div className="mb-[clamp(20px,2.5vw,36px)] overflow-hidden rounded-[18px] border border-secondary/10">
        <div
          className="relative min-h-[180px] bg-cover bg-center px-[clamp(18px,2.5vw,32px)] py-[clamp(22px,3vw,36px)]"
          style={{
            backgroundImage: `linear-gradient(100deg, color-mix(in srgb, var(--charcoal-black) 72%, transparent), transparent 60%), url("${categoryDetails?.backdrop ?? ""}")`,
          }}
        >
          <div className="relative max-w-[560px] text-cream-white">
            <p className="font-Poppins text-[11px] font-medium tracking-[0.16em] uppercase text-cream-white/65">
              Category
            </p>
            <h1 className="mt-[8px] font-garamond text-[clamp(34px,4.2vw,52px)] leading-[1.02]">
              {categoryDetails?.label ?? category}
            </h1>
            <p className="mt-[10px] font-Poppins text-[14px] font-light text-cream-white/70">
              {productsInCategory.length} products ready to browse.
            </p>
          </div>
        </div>
      </div>

      <SectionHeader
        title={`Shop ${categoryDetails?.label ?? category}`}
        description="Everything we make in this aisle, sorted for you."
        actionTo="/products/categories"
        actionLabel="All Categories"
      />

      <div className="mt-[clamp(20px,2.5vw,32px)] grid grid-cols-2 gap-[14px] sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {productsInCategory.map((product) => (
          <ProductCard
            key={product.id}
            category={category}
            productID={product.id}
            className="w-full rounded-[14px] bg-cream-white"
          />
        ))}
      </div>
    </section>
  );
}
