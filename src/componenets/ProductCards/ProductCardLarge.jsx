import products from "@/data/products";
import ProductCardSmall from "./ProductCardSmall";

export default function ProductCardLarge({
  category,
  productID,
  colorID,
  imageIndex,
}) {
  const product = products[category.id].find(
    (product) => product.id === productID,
  );
  const ProductImageURL = product.images.find(
    (colorGroup) => colorGroup.color === colorID,
  ).files[imageIndex].thumbnail;

  return (
    <div
      className={`@container-size w-full h-full flex items-end justify-end`}
      style={{
        backgroundImage: `url(${ProductImageURL})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <ProductCardSmall className="" product={product} category={category} />
    </div>
  );
}
