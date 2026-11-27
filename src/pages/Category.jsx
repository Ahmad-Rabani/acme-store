import { useParams } from "react-router";
import products from "@/data/products";
import categories from "@/data/categories";
import ProductCard from "@/componenets/ProductCards/ProductCard";

export default function Category() {
  const params = useParams();
  const category = params.category;
  const categoryDetails = categories.find(({ id }) => id === category);
  const productsInCategory = products[category] || null;

  return productsInCategory ? (
    <div className="py-4">
      <div className="m-[0_0_1vw_1vw] font-light">
        <h1 className="text-[4vw]">
          {(categoryDetails?.label ?? category).toUpperCase()}
        </h1>
        <p className="ml-[0.5vw] text-[1.6vw] text-card-foreground/60 translate-y-[-0.8vw]">
          Everything we make, sorted for you.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {productsInCategory.map((product) => (
          <ProductCard
            key={product.id}
            category={category}
            productID={product.id}
          />
        ))}
      </div>
    </div>
  ) : (
    <div className="flex flex-col items-center justify-center h-full">
      <h1 className="text-[4vw] font-[370]">
        CATEGORY "{category.toUpperCase()}" NOT FOUND
      </h1>
    </div>
  );
}
