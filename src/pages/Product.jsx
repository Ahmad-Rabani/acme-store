import products from "@/data/products";
import categories from "@/data/categories";
import RatingStars from "@/componenets/ui/RatingStars";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";
import colors from "@/data/colors";
import { Link, useParams } from "react-router";

export default function Product() {
  const params = useParams();
  const category = params.category;
  const categoryDetails = categories.find(({ id }) => id === category);

  const product = products[params.category].find((product) => {
    return product.id === params.productId;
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
      imageAddress: image.full ?? image.thumbnail,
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
    <section className="my-4 min-w-0 bg-background text-foreground">
      <div className="grid min-w-0 grid-cols-1 lg:grid-cols-[minmax(0,1.15fr)_minmax(22rem,0.85fr)]">
        <div className="relative min-h-[80vw] overflow-hidden border border-foreground/20 bg-footer-background text-card-foreground sm:min-h-[min(68vw,760px)] lg:min-h-[min(68vw,860px)]">
          <img
            src={selectedImage.imageAddress}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-contain p-[8vw] sm:p-[5vw] lg:p-[4vw]"
          />

          <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 sm:px-6">
            <button
              type="button"
              disabled={selectedImage.index === 0}
              className="flex size-24 items-center justify-center rounded-full border border-foreground/30 text-background/85 bg-foreground transition-colors hover:text-foreground hover:bg-background disabled:opacity-0"
              onClick={goLeft}
            >
              <ArrowLeft className="size-10" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={
                selectedImage.index === selectedColorGroup.images.length - 1
              }
              className="flex size-24 items-center justify-center rounded-full border border-foreground/30 text-background/85 bg-foreground transition-colors hover:text-foreground hover:bg-background disabled:opacity-0"
              onClick={goRight}
            >
              <ArrowRight className="size-10" aria-hidden="true" />
            </button>
          </div>

          {product.colors.length > 0 && (
            <div className="absolute right-6 top-6 flex items-center gap-5">
              {product.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`Select ${color} color`}
                  aria-pressed={selectedColorGroup.color === color}
                  className={`size-9 rounded-full border border-foreground/30 transition-transform hover:scale-110 ${
                    selectedColorGroup.color === color
                      ? "ring-2 ring-foreground ring-offset-2 ring-offset-background"
                      : ""
                  }`}
                  style={{ backgroundColor: colors[color] }}
                  onClick={() => {
                    const nextColorGroup = getSelectedColorGroup(color);
                    setSelectedColorGroup(nextColorGroup);
                    setSelectedImage(getSelectedImage(nextColorGroup, 0));
                  }}
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex min-w-0 flex-col items-start justify-center gap-8 p-[clamp(2rem,6vw,50rem)]">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center justify-start gap-x-3 gap-y-1 text-[clamp(11px,0.9vw,13px)] font-medium tracking-[0.12em]"
          >
            <Link
              to="/"
              className="underline underline-offset-4 hover:text-foreground-supporting"
            >
              HOME
            </Link>
            <span className="text-foreground-supporting">/</span>
            {/* TODO: Make catagories page. */}
            <Link
              to={categoryDetails.to}
              className="underline underline-offset-4 hover:text-foreground-supporting"
            >
              {categoryDetails.label.toUpperCase()}
            </Link>
            <span className="text-foreground-supporting">/</span>
            <span className="text-foreground-supporting">
              {product.id.toUpperCase()}
            </span>
          </nav>

          <div className="flex w-full flex-col items-start gap-5 py-5 sm:py-8">
            <h1 className="break-words text-[clamp(32px,5vw,64px)] font-light leading-[0.94] pb-[0.1em] tracking-[-0.05em]">
              {product.name}
            </h1>

            {/* 
                Temporary fallback until rating data is added. 
                TODO: ADD RATINGS
            */}
            <div className="flex flex-wrap items-center justify-start gap-x-4 gap-y-2">
              <RatingStars rating={product.rating ?? 0} />
              <span className="text-sm text-foreground-supporting">
                {product.rating == null
                  ? "No ratings yet"
                  : `${product.rating} / 5`}
              </span>
            </div>

            <p className="w-full max-w-prose text-base font-light leading-relaxed text-foreground-supporting">
              {product.description}
            </p>
          </div>

          <div className="pt-1 text-left">
            {/* 
                Temporary fallback until price data is added.
                TODO: ADD PRICES
             */}
            {hasPrice ? (
              <div className="flex flex-wrap items-baseline justify-start gap-x-4 gap-y-2">
                <span className="font-light tracking-tight text-[max(2.5vw,13rem)]">
                  {discountedPrice.toFixed(2)}
                  <span className="text-[max(1.5vw,9.75rem)]">$</span>
                </span>
                {hasDiscount && (
                  <>
                    <del className="text-lg text-foreground-supporting">
                      {product.price.toFixed(2) + "$"}
                    </del>
                    <span className="text-lg font-medium tracking-wide text-foreground-supporting">
                      {Math.round(product.discountRate * 100)}% OFF
                    </span>
                  </>
                )}
              </div>
            ) : (
              <p className="text-[max(2.5vw,13rem)]">Price Unavailable</p>
            )}
          </div>
          {/* TODO: HANDLE ADD TO CART */}
          <button
            type="button"
            className="mt-6 h-[clamp(48px,6vw,72px)] w-full border border-foreground bg-foreground font-medium tracking-[0.12em] text-background transition-colors hover:bg-background hover:text-foreground cursor-pointer"
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </section>
  );
}
