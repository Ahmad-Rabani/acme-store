import Card from "@/componenets/ui/Card";
import products from "@/data/products";
import categories from "@/data/categories";
import RatingStars from "@/componenets/ui/RatingStars";
import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import colors from "@/data/colors";
import { twMerge } from "cn";
import { useDispatch } from "react-redux";
import { addToCart } from "@/state/cart/cartSlice";
import { openSidebar } from "@/state/sidebar/sidebarSlice";

const categoryPaths = Object.fromEntries(
  categories.map(({ id, to }) => [id, to]),
);

export default function ProductCard({ className, category, productID }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const product = products[category].find((entry) => {
    return entry.id === productID;
  });

  function getSelectedColorGroup(color) {
    const imageGroup = product.images.find((image) => image.color === color);
    return { color, images: imageGroup.files };
  }

  const [selectedColorGroup, setSelectedColorGroup] = useState(() =>
    getSelectedColorGroup(product.colors[0] ?? product.images[0]?.color),
  );

  function getSelectedImage(colorGroup, imageIndex) {
    const image = colorGroup.images[imageIndex];
    return {
      index: imageIndex,
      thumbnailAddress: image.thumbnail,
    };
  }

  const [selectedImage, setSelectedImage] = useState(() =>
    getSelectedImage(selectedColorGroup, 0),
  );

  const hasPrice = typeof product.price === "number";
  const hasDiscount =
    hasPrice &&
    typeof product.discountRate === "number" &&
    product.discountRate > 0 &&
    product.discountRate < 1;
  const discountedPrice = hasDiscount
    ? product.price * (1 - product.discountRate)
    : product.price;
  const rating =
    typeof product.rating === "number" && product.rating > 0
      ? product.rating
      : 4;
  const productPath = `${categoryPaths[category]}/${product.id}`;

  function goLeft(event) {
    event.preventDefault();
    event.stopPropagation();
    setSelectedImage((prev) =>
      getSelectedImage(
        selectedColorGroup,
        prev.index > 0 ? prev.index - 1 : prev.index,
      ),
    );
  }

  function goRight(event) {
    event.preventDefault();
    event.stopPropagation();
    setSelectedImage((prev) =>
      getSelectedImage(
        selectedColorGroup,
        prev.index >= selectedColorGroup.images.length - 1
          ? prev.index
          : prev.index + 1,
      ),
    );
  }

  function handleAddToCart(event) {
    event.preventDefault();
    event.stopPropagation();
    dispatch(
      addToCart({
        productId: product.id,
        category,
        name: product.name,
        thumbnail: selectedImage.thumbnailAddress,
        price: product.price,
        discountRate: product.discountRate,
        color: selectedColorGroup.color,
        quantity: 1,
      }),
    );
    dispatch(openSidebar("cart"));
  }

  function openProduct(event) {
    if (event.target.closest("button, a")) return;
    navigate(productPath);
  }

  return (
    <Card
      role="link"
      tabIndex={0}
      onClick={openProduct}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          navigate(productPath);
        }
      }}
      className={twMerge(
        "@container group relative flex h-auto cursor-pointer flex-col overflow-hidden rounded-[14px] border-secondary/10 bg-cream-white shadow-[0_14px_34px_-26px_rgba(0,0,0,0.45)] transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-[3px] hover:border-secondary/25 hover:shadow-[0_22px_40px_-24px_rgba(0,0,0,0.5)]",
        className,
      )}
    >
      <div className="relative overflow-hidden bg-[#f3f1ec]">
        <div
          className="relative aspect-square w-full bg-contain bg-center bg-no-repeat transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          style={{
            backgroundImage: `url("${selectedImage.thumbnailAddress}")`,
          }}
        />
        {hasDiscount ? (
          <span className="absolute top-[10px] right-[10px] z-[2] rounded-full bg-primary px-[8px] py-[3px] font-Poppins text-[10px] font-semibold tracking-[0.08em] text-secondary">
            {Math.round(product.discountRate * 100)}% OFF
          </span>
        ) : null}

        <div className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-between p-[8px] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <button
            type="button"
            disabled={selectedImage.index === 0}
            className="pointer-events-auto flex size-[28px] items-center justify-center rounded-full bg-secondary/75 text-primary backdrop-blur-sm transition-transform duration-300 hover:scale-105 disabled:opacity-0"
            onClick={goLeft}
          >
            <ArrowLeft className="size-[14px]" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={
              selectedImage.index === selectedColorGroup.images.length - 1
            }
            className="pointer-events-auto flex size-[28px] items-center justify-center rounded-full bg-secondary/75 text-primary backdrop-blur-sm transition-transform duration-300 hover:scale-105 disabled:opacity-0"
            onClick={goRight}
          >
            <ArrowRight className="size-[14px]" aria-hidden="true" />
          </button>
        </div>

        <div className="absolute top-0 left-0 z-[2] p-[8px]">
          <div className="flex flex-col gap-[6px]">
            {product.colors.map((color) => (
              <button
                key={color}
                type="button"
                aria-label={`Select ${color}`}
                className="size-[14px] cursor-pointer rounded-full border-2 border-cream-white shadow-[0_2px_8px_rgba(0,0,0,0.25)] transition-transform duration-200 hover:scale-110"
                style={{ backgroundColor: colors[color] }}
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  const nextColorGroup = getSelectedColorGroup(color);
                  setSelectedColorGroup(nextColorGroup);
                  setSelectedImage(getSelectedImage(nextColorGroup, 0));
                }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-[8px] px-[12px] pt-[10px] pb-[12px] text-secondary">
        <Link
          to={productPath}
          className="line-clamp-2 font-Poppins text-[clamp(11px,2.4cqh,13px)] font-semibold leading-snug tracking-[0.04em]"
          onClick={(event) => event.stopPropagation()}
        >
          {product.name.toUpperCase()}
        </Link>
        <RatingStars rating={rating} className="text-[clamp(11px,8cqw,14px)]" />

        <div className="mt-auto flex items-end justify-between gap-[8px]">
          <div className="min-w-0 text-left">
            {hasPrice ? (
              <div className="flex flex-wrap items-baseline gap-x-[6px]">
                <span className="font-Poppins text-[clamp(16px,11cqw,22px)] font-medium tracking-tight">
                  {discountedPrice.toFixed(2)}
                  <span className="text-[0.55em]">$</span>
                </span>
                {hasDiscount ? (
                  <del className="font-Poppins text-[clamp(11px,6.5cqw,13px)] text-secondary/45">
                    {product.price.toFixed(2)}$
                  </del>
                ) : null}
              </div>
            ) : (
              <p className="font-Poppins text-[clamp(11px,7cqw,13px)] text-secondary/55">
                Price Unavailable
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex shrink-0 items-center gap-[6px] bg-secondary px-[10px] py-[8px] font-Poppins text-[10px] font-semibold tracking-[0.1em] text-primary uppercase transition-colors duration-200 hover:bg-primary hover:text-secondary"
          >
            <ShoppingBag className="size-[13px]" strokeWidth={1.7} />
            Add
          </button>
        </div>
      </div>
    </Card>
  );
}
