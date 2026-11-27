import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import CategoriesCard from "@/componenets/CategoriesCard";
import SectionHeader from "@/componenets/SectionHeader";
import categories from "@/data/categories";

export default function FeatureCategories() {
  const scrollerRef = useRef(null);

  function scrollByCard(direction) {
    const node = scrollerRef.current;
    if (!node) return;
    const amount = Math.min(320, node.clientWidth * 0.7);
    node.scrollBy({ left: direction * amount, behavior: "smooth" });
  }

  return (
    <section className="w-full px-[clamp(16px,3vw,48px)] py-[clamp(36px,5vw,72px)]">
      <SectionHeader
        eyebrow="Popular categories"
        title="Featured Categories"
        description="Choose your necessary products from these featured categories. We deliver everything you need straight to your door."
        actionTo="/products/categories"
        actionLabel="View All"
      />

      <div className="relative mt-[clamp(22px,3vw,40px)]">
        <div className="mb-[12px] flex justify-end gap-[8px]">
          <button
            type="button"
            aria-label="Scroll categories left"
            onClick={() => scrollByCard(-1)}
            className="inline-flex size-[36px] items-center justify-center rounded-full border border-secondary/15 bg-cream-white text-secondary transition-colors hover:bg-secondary hover:text-primary"
          >
            <ChevronLeft className="size-[16px]" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            aria-label="Scroll categories right"
            onClick={() => scrollByCard(1)}
            className="inline-flex size-[36px] items-center justify-center rounded-full border border-secondary/15 bg-cream-white text-secondary transition-colors hover:bg-secondary hover:text-primary"
          >
            <ChevronRight className="size-[16px]" strokeWidth={1.8} />
          </button>
        </div>

        <div
          ref={scrollerRef}
          className="scrollbar flex gap-[14px] overflow-x-auto pb-[6px] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((category) => (
            <CategoriesCard
              key={category.id}
              category={category}
              className="h-[210px] w-[160px] shrink-0 sm:h-[230px] sm:w-[180px]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
