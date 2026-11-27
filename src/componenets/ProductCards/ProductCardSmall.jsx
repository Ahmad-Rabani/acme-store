import { twMerge } from "cn";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

export default function ProductCardSmall({ product, category, className }) {
  const price = product.discountRate
    ? product.price * (1 - product.discountRate)
    : product.price;
  const omittedPrice = product.discountRate ? product.price : null;
  const discountPercentage = product.discountRate
    ? product.discountRate * 100 + "% OFF"
    : null;

  return (
    <Link
      className={twMerge(
        "group text-[2.3cqw] font-normal font-Poppins text-footer-foreground w-[53cqw] h-[25cqh] m-[0.5em] bg-footer-background/50 backdrop-blur-2xl py-[0.5em] px-[0.7em]",
        className,
      )}
      to={`${category.to}/${product.id}`}
    >
      <div className="h-full w-full flex flex-col justify-between">
        <p className="line-clamp-1">{product.name.toUpperCase()}</p>
        <div className="flex flex-row">
          <p className="text-current/80 text-[0.9em] line-clamp-2 w-[80%]">
            {product.description}
          </p>
          <div className="w-[20%] flex flex-row justify-end text-[1em] text-footer-foreground">
            <ArrowRight className="h-full w-auto aspect-square group-hover:-rotate-45 transition-transform duration-100" />
          </div>
        </div>
        <div className="flex flex-row justify-between items-center gap-[1em]">
          <div className="flex flex-row gap-[0.5em]">
            {omittedPrice && (
              <div>
                <p className="h-full flex flex-col justify-center text-current/50 text-[1em] line-through">
                  ${omittedPrice.toFixed(2)}
                </p>
              </div>
            )}
            <p className="flex flex-row gap-4 italic">${price.toFixed(2)}</p>
          </div>
          {discountPercentage && (
            <span className="bg-alert-background text-alert-foreground text-[0.8em] py-1 px-2 rounded">
              {discountPercentage}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
