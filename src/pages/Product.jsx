import products from "@/data/products";
import categories from "@/data/categories";
import RatingStars from "@/componenets/ui/RatingStars";
import { ArrowLeft, ArrowRight, Minus, Plus, ShoppingBag } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import colors from "@/data/colors";
import { Link, useParams } from "react-router";
import { useDispatch } from "react-redux";
import { addToCart } from "@/state/cart/cartSlice";
import { openSidebar } from "@/state/sidebar/sidebarSlice";

export default function Product() {
  const params = useParams();
  const dispatch = useDispatch();
  const category = params.category;
  const categoryDetails = categories.find(({ id }) => id === category);
  const product = products[params.category]?.find((entry) => {
    return entry.id === params.productId;
  });

  const initialColor = product?.colors?.[0] ?? product?.images?.[0]?.color;
  const initialColorGroup = useMemo(() => {
    if (!product || !initialColor) return null;
    const imageGroup = product.images.find((image) => image.color === initialColor);
    return { color: initialColor, images: imageGroup?.files ?? [] };
  }, [product, initialColor]);

  const [selectedColorGroup, setSelectedColorGroup] = useState(initialColorGroup);
  const [selectedImage, setSelectedImage] = useState(() => {
    const image = initialColorGroup?.images?.[0];
    return {
      index: 0,
      imageAddress: image?.full ?? image?.thumbnail ?? "",
      thumbnail: image?.thumbnail ?? "",
    };
  });
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!initialColorGroup) return;
    const image = initialColorGroup.images?.[0];
    setSelectedColorGroup(initialColorGroup);
    setSelectedImage({
      index: 0,
      imageAddress: image?.full ?? image?.thumbnail ?? "",
      thumbnail: image?.thumbnail ?? "",
    });
    setQuantity(1);
  }, [params.category, params.productId, initialColorGroup]);

  if (!product || !categoryDetails || !selectedColorGroup) {
    return (
      <section className="flex min-h-[50vh] flex-col items-center justify-center gap-[12px] px-[24px] text-center">
        <h1 className="font-garamond text-[clamp(32px,4vw,48px)]">
          Product not found
        </h1>
        <Link
          to="/products"
          className="bg-secondary px-[16px] py-[11px] font-Poppins text-[12px] font-semibold tracking-[0.12em] text-primary uppercase"
        >
          Back to Store
        </Link>
      </section>
    );
  }

  function getSelectedColorGroup(color) {
    const imageGroup = product.images.find((image) => image.color === color);
    return { color, images: imageGroup.files };
  }

  function getSelectedImage(colorGroup, imageIndex) {
    const image = colorGroup.images[imageIndex];
    return {
      index: imageIndex,
      imageAddress: image.full ?? image.thumbnail,
      thumbnail: image.thumbnail,
    };
  }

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

  function handleAddToCart() {
    dispatch(
      addToCart({
        productId: product.id,
        category,
        name: product.name,
        thumbnail: selectedImage.thumbnail,
        price: product.price,
        discountRate: product.discountRate,
        color: selectedColorGroup.color,
        quantity,
      }),
    );
    dispatch(openSidebar("cart"));
  }

  return (
    <section className="min-w-0 bg-background px-[clamp(16px,3vw,48px)] py-[clamp(20px,3vw,40px)] text-foreground">
      <div className="grid min-w-0 gap-[18px] lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
        <div className="relative min-h-[70vw] overflow-hidden rounded-[18px] border border-secondary/10 bg-[#f3f1ec] sm:min-h-[min(62vw,720px)] lg:min-h-[min(62vw,820px)]">
          <img
            src={selectedImage.imageAddress}
            alt={product.name}
            className="absolute inset-0 h-full w-full object-contain p-[clamp(24px,5vw,64px)]"
          />

          <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-[14px]">
            <button
              type="button"
              disabled={selectedImage.index === 0}
              className="flex size-[42px] items-center justify-center rounded-full bg-secondary text-primary transition-transform hover:scale-105 disabled:opacity-0"
              onClick={goLeft}
            >
              <ArrowLeft className="size-[18px]" aria-hidden="true" />
            </button>
            <button
              type="button"
              disabled={
                selectedImage.index === selectedColorGroup.images.length - 1
              }
              className="flex size-[42px] items-center justify-center rounded-full bg-secondary text-primary transition-transform hover:scale-105 disabled:opacity-0"
              onClick={goRight}
            >
              <ArrowRight className="size-[18px]" aria-hidden="true" />
            </button>
          </div>

          {product.colors.length > 0 && (
            <div className="absolute top-[16px] right-[16px] flex items-center gap-[8px] rounded-full bg-cream-white/90 px-[10px] py-[8px] backdrop-blur-sm">
              {product.colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  aria-label={`Select ${color} color`}
                  aria-pressed={selectedColorGroup.color === color}
                  className={`size-[18px] rounded-full border border-secondary/20 transition-transform hover:scale-110 ${
                    selectedColorGroup.color === color
                      ? "ring-2 ring-secondary ring-offset-2 ring-offset-cream-white"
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

        <div className="flex min-w-0 flex-col justify-center gap-[22px] rounded-[18px] border border-secondary/10 bg-cream-white p-[clamp(20px,3vw,36px)]">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-x-[8px] gap-y-[4px] font-Poppins text-[11px] font-medium tracking-[0.12em] uppercase text-secondary/55"
          >
            <Link to="/" className="hover:text-secondary">
              Home
            </Link>
            <span>/</span>
            <Link to={categoryDetails.to} className="hover:text-secondary">
              {categoryDetails.label}
            </Link>
            <span>/</span>
            <span className="text-secondary/40">{product.name}</span>
          </nav>

          <div className="flex flex-col gap-[14px]">
            <h1 className="font-garamond text-[clamp(32px,4.4vw,56px)] font-medium leading-[0.98] tracking-[-0.03em]">
              {product.name}
            </h1>

            <div className="flex flex-wrap items-center gap-x-[12px] gap-y-[6px]">
              <RatingStars rating={product.rating ?? 4} />
              <span className="font-Poppins text-[13px] text-secondary/55">
                {product.rating == null
                  ? "Guest favorite"
                  : `${product.rating} / 5`}
              </span>
            </div>

            <p className="max-w-prose font-Poppins text-[15px] font-light leading-relaxed text-secondary/65">
              {product.description}
            </p>
          </div>

          <div>
            {hasPrice ? (
              <div className="flex flex-wrap items-baseline gap-x-[12px] gap-y-[6px]">
                <span className="font-Poppins text-[clamp(28px,3vw,40px)] font-medium tracking-tight">
                  ${discountedPrice.toFixed(2)}
                </span>
                {hasDiscount && (
                  <>
                    <del className="font-Poppins text-[16px] text-secondary/45">
                      ${product.price.toFixed(2)}
                    </del>
                    <span className="rounded-full bg-primary px-[10px] py-[4px] font-Poppins text-[11px] font-semibold tracking-[0.08em] text-secondary uppercase">
                      {Math.round(product.discountRate * 100)}% off
                    </span>
                  </>
                )}
              </div>
            ) : (
              <p className="font-Poppins text-[18px] text-secondary/55">
                Price Unavailable
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-[12px]">
            <div className="inline-flex items-center border border-secondary/15">
              <button
                type="button"
                aria-label="Decrease quantity"
                className="inline-flex size-[44px] items-center justify-center hover:bg-secondary/5"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              >
                <Minus className="size-[14px]" strokeWidth={1.8} />
              </button>
              <span className="min-w-[36px] text-center font-Poppins text-[14px]">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                className="inline-flex size-[44px] items-center justify-center hover:bg-secondary/5"
                onClick={() => setQuantity((value) => value + 1)}
              >
                <Plus className="size-[14px]" strokeWidth={1.8} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAddToCart}
              className="inline-flex h-[44px] flex-1 items-center justify-center gap-[8px] bg-secondary px-[18px] font-Poppins text-[12px] font-semibold tracking-[0.14em] text-primary uppercase transition-colors hover:bg-primary hover:text-secondary"
            >
              <ShoppingBag className="size-[15px]" strokeWidth={1.7} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
