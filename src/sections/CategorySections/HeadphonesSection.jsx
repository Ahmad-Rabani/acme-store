import ProductCardLarge from "@/componenets/ProductCards/ProductCardLarge";
import categories from "@/data/categories";
import CategorySectionWrapper from "./CategorySectionWrapper";

export default function HeadphonesSection() {
  const category = categories.find(({ id }) => id === "headphones");
  return (
    <CategorySectionWrapper
      category={category}
      categoryDescription="Discover beautifully designed Headphones."
    >
      <ProductCardLarge
        category={category}
        productID={"beats-on-ear"}
        colorID={"white"}
        imageIndex={0}
      />
    </CategorySectionWrapper>
  );
}
