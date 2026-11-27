import products from "@/data/products";
import Card from "@/componenets/ui/Card";
import { Link } from "react-router";

export default function CategoriesCard({ category, className = "" }) {
  const count = products[category.id]?.length ?? 0;

  return (
    <div className={`@container h-full min-w-0 ${className}`}>
      <Link
        to={category.to}
        className="group block h-full w-full min-w-0"
      >
        <Card className="flex h-full w-full flex-col items-center justify-between border-0 p-3 hover:bg-card-background/50">
          <p className="text-center font-semibold text-[11cqw]">
            {category.label}
          </p>

          <img
            src={category.icon}
            alt=""
            className="min-h-0 w-full flex-1 object-contain transition-transform duration-300 group-hover:scale-110"
          />

          <p className="text-[10cqw] text-card-foreground/60">
            {count} {count === 1 ? "item" : "items"}
          </p>
        </Card>
      </Link>
    </div>
  );
}
