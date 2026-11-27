import Card from "@/componenets/ui/Card";
import products from "@/data/products";
import categories from "@/data/categories";
import RatingStars from "@/componenets/ui/RatingStars";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import colors from "@/data/colors";
import { twMerge } from "cn";

const categoryPaths = Object.fromEntries(
  categories.map(({ id, to }) => [id, to]),
);

export default function ProductCard({ className, category, productID }) {
  const product = products[category].find((product) => {
    return product.id === productID;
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

  function goLeft() {
    setSelectedImage((prev) =>
      getSelectedImage(
        selectedColorGroup,
        prev.index > 0 ? prev.index - 1 : prev.index,
      ),
    );
  }

  function goRight() {
    setSelectedImage((prev) =>
      getSelectedImage(
        selectedColorGroup,
        prev.index >= selectedColorGroup.images.length - 1
          ? prev.index
          : prev.index + 1,
      ),
    );
  }

  return (
    <Card
      className={twMerge(
        "@container group relative flex h-auto cursor-pointer flex-col overflow-hidden rounded-[0.45em] hover:-translate-y-[3px] hover:border-card-foreground/25 hover:shadow-[0_24px_48px_-24px_rgba(0,0,0,0.55)]",
        className,
      )}
    >
      <Link className="block" to={`${categoryPaths[category]}/${product.id}`}>
        <div className="relative overflow-hidden bg-[color-mix(in_srgb,var(--cream-white)_88%,var(--card-background))]">
          <div
            className="relative w-full aspect-square bg-contain bg-center bg-no-repeat transition-transform duration-500 ease-out group-hover:scale-[1.04]"
            style={{
              backgroundImage: `url("${selectedImage.thumbnailAddress}")`,
            }}
          />
          {hasDiscount ? (
            <span className="absolute top-[0.55em] right-[0.55em] rounded-full bg-primary px-[0.55em] py-[0.2em] font-Poppins text-[clamp(8px,6cqw,11px)] font-medium tracking-[0.08em] text-secondary">
              {Math.round(product.discountRate * 100)}% OFF
            </span>
          ) : null}
        </div>
        <div className="flex flex-col gap-[0.35em] px-[0.7em] pt-[0.65em] pb-[0.75em]">
          <h1 className="line-clamp-2 text-[clamp(9px,2.1cqh,13px)] font-medium leading-snug tracking-[0.04em]">
            {product.name.toUpperCase()}
          </h1>
          <RatingStars
            rating={rating}
            className="text-[clamp(0.75rem,8cqw,11rem)]"
          />

          <div className="text-left">
            {hasPrice ? (
              <div className="flex flex-wrap items-baseline justify-start gap-x-[0.45em]">
                <span className="font-light tracking-tight text-[clamp(14px,12cqw,22px)]">
                  {discountedPrice.toFixed(2)}
                  <span className="text-[0.55em]">$</span>
                </span>
                {hasDiscount && (
                  <del className="text-[clamp(9px,6.5cqw,12px)] text-foreground-supporting">
                    {product.price.toFixed(2)}$
                  </del>
                )}
              </div>
            ) : (
              <p className="text-[clamp(9px,7cqw,12px)] text-current/60">
                Price Unavailable
              </p>
            )}
          </div>
        </div>
      </Link>
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 aspect-square">
        <div className="absolute inset-0 flex flex-row items-center justify-between p-[0.5em] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100">
          <button
            type="button"
            disabled={selectedImage.index === 0}
            className="pointer-events-none flex size-[2.2em] items-center justify-center rounded-full bg-secondary/70 text-primary backdrop-blur-sm transition-transform duration-300 group-hover:pointer-events-auto group-focus-within:pointer-events-auto hover:scale-105 disabled:opacity-0"
            onClick={goLeft}
          >
            <ArrowLeft className="size-[1.1em]" aria-hidden="true" />
          </button>
          <button
            type="button"
            disabled={
              selectedImage.index === selectedColorGroup.images.length - 1
            }
            className="pointer-events-none flex size-[2.2em] items-center justify-center rounded-full bg-secondary/70 text-primary backdrop-blur-sm transition-transform duration-300 group-hover:pointer-events-auto group-focus-within:pointer-events-auto hover:scale-105 disabled:opacity-0"
            onClick={goRight}
          >
            <ArrowRight className="size-[1.1em]" aria-hidden="true" />
          </button>
        </div>

        <div className="absolute top-0 left-0">
          <div className="flex h-[clamp(50rem,30cqw,90rem)] w-auto aspect-1/3 flex-col gap-[0.35em] p-[0.55em]">
            {product.colors.map((color) => (
              <button
                key={color}
                type="button"
                aria-label={`Select ${color}`}
                className="pointer-events-auto aspect-square h-auto w-full cursor-pointer rounded-full border-2 border-cream-white/70 shadow-[0_2px_8px_rgba(0,0,0,0.2)] transition-transform duration-200 hover:scale-110"
                style={{ backgroundColor: colors[color] }}
                onClick={() => {
                  const nextColorGroup = getSelectedColorGroup(color);
                  setSelectedColorGroup(nextColorGroup);
                  setSelectedImage(getSelectedImage(nextColorGroup, 0));
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </Card>
  );
}
