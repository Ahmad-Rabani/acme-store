import products from "@/data/products";
import { Link } from "react-router";
import { twMerge } from "cn";

export default function CategoriesCard({ category, className = "" }) {
  const count = products[category.id]?.length ?? 0;

  return (
    <div className={twMerge("@container h-full min-w-0", className)}>
      <Link
        to={category.to}
        className="group flex h-full w-full min-w-0 flex-col items-center justify-between rounded-[16px] border border-secondary/8 bg-cream-white px-[14px] py-[16px] text-secondary shadow-[0_10px_30px_-24px_rgba(0,0,0,0.35)] transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-[2px] hover:border-secondary/20 hover:shadow-[0_18px_36px_-22px_rgba(0,0,0,0.4)]"
      >
        <p className="text-center font-Poppins text-[clamp(12px,11cqw,14px)] font-semibold tracking-[0.03em]">
          {category.label}
        </p>

        <div className="my-[10px] flex size-[64px] items-center justify-center rounded-full bg-primary/25 sm:size-[72px]">
          <img
            src={category.icon}
            alt=""
            className="size-[58%] object-contain transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        <p className="rounded-full bg-secondary/5 px-[10px] py-[4px] font-Poppins text-[clamp(10px,9.5cqw,12px)] text-secondary/55">
          {count} {count === 1 ? "Product" : "Products"}
        </p>
      </Link>
    </div>
  );
}
