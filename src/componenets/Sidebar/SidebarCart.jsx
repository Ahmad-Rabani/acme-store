import { Link } from "react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import {
  clearCart,
  removeFromCart,
  updateCartQuantity,
} from "@/state/cart/cartSlice";
import { closeSidebar } from "@/state/sidebar/sidebarSlice";

function linePrice(item) {
  if (typeof item.price !== "number") return null;
  if (typeof item.discountRate === "number" && item.discountRate > 0) {
    return item.price * (1 - item.discountRate);
  }
  return item.price;
}

export default function SidebarCart() {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart.items);

  const subtotal = items.reduce((sum, item) => {
    const unit = linePrice(item);
    if (unit == null) return sum;
    return sum + unit * item.quantity;
  }, 0);

  const pricedCount = items.filter((item) => typeof item.price === "number").length;

  if (items.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center gap-[14px] px-[24px] text-center">
        <p className="font-garamond text-[32px] leading-none">Your bag is empty</p>
        <p className="max-w-[28ch] font-Poppins text-[14px] font-light text-secondary/60">
          Browse the store and add something you love.
        </p>
        <Link
          to="/products"
          onClick={() => dispatch(closeSidebar())}
          className="mt-[8px] bg-secondary px-[16px] py-[11px] font-Poppins text-[12px] font-semibold tracking-[0.12em] text-primary uppercase"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="min-h-0 flex-1 overflow-y-auto px-[16px] py-[14px]">
        <ul className="flex flex-col gap-[12px]">
          {items.map((item) => {
            const unit = linePrice(item);
            return (
              <li
                key={item.key}
                className="grid grid-cols-[72px_1fr] gap-[12px] rounded-[14px] border border-secondary/10 bg-background p-[10px]"
              >
                <Link
                  to={`/products/${item.category}/${item.productId}`}
                  onClick={() => dispatch(closeSidebar())}
                  className="overflow-hidden rounded-[10px] bg-[#f3f1ec]"
                >
                  <div
                    className="aspect-square bg-contain bg-center bg-no-repeat"
                    style={
                      item.thumbnail
                        ? { backgroundImage: `url("${item.thumbnail}")` }
                        : undefined
                    }
                  />
                </Link>

                <div className="flex min-w-0 flex-col justify-between gap-[8px]">
                  <div className="flex items-start justify-between gap-[8px]">
                    <div className="min-w-0">
                      <Link
                        to={`/products/${item.category}/${item.productId}`}
                        onClick={() => dispatch(closeSidebar())}
                        className="line-clamp-2 font-Poppins text-[13px] font-medium leading-snug"
                      >
                        {item.name}
                      </Link>
                      {item.color ? (
                        <p className="mt-[4px] font-Poppins text-[11px] tracking-[0.06em] text-secondary/50 uppercase">
                          {item.color}
                        </p>
                      ) : null}
                    </div>
                    <button
                      type="button"
                      aria-label={`Remove ${item.name}`}
                      className="inline-flex size-[28px] shrink-0 items-center justify-center rounded-full text-secondary/45 transition-colors hover:bg-secondary hover:text-primary"
                      onClick={() => dispatch(removeFromCart(item.key))}
                    >
                      <Trash2 className="size-[14px]" strokeWidth={1.7} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-[8px]">
                    <div className="inline-flex items-center border border-secondary/15">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        className="inline-flex size-[28px] items-center justify-center hover:bg-secondary/5"
                        onClick={() =>
                          dispatch(
                            updateCartQuantity({
                              key: item.key,
                              quantity: item.quantity - 1,
                            }),
                          )
                        }
                      >
                        <Minus className="size-[12px]" strokeWidth={1.8} />
                      </button>
                      <span className="min-w-[28px] text-center font-Poppins text-[12px]">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        className="inline-flex size-[28px] items-center justify-center hover:bg-secondary/5"
                        onClick={() =>
                          dispatch(
                            updateCartQuantity({
                              key: item.key,
                              quantity: item.quantity + 1,
                            }),
                          )
                        }
                      >
                        <Plus className="size-[12px]" strokeWidth={1.8} />
                      </button>
                    </div>

                    <p className="font-Poppins text-[13px] font-medium">
                      {unit == null ? "—" : `$${(unit * item.quantity).toFixed(2)}`}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="border-t border-secondary/10 px-[16px] py-[16px]">
        <div className="mb-[12px] flex items-center justify-between font-Poppins text-[14px]">
          <span className="text-secondary/60">
            Subtotal{pricedCount < items.length ? " *" : ""}
          </span>
          <span className="font-semibold">
            {pricedCount === 0 ? "Pending" : `$${subtotal.toFixed(2)}`}
          </span>
        </div>
        {pricedCount < items.length ? (
          <p className="mb-[12px] font-Poppins text-[11px] text-secondary/45">
            * Some items are awaiting final pricing from the store.
          </p>
        ) : null}

        <div className="flex flex-col gap-[8px]">
          <button
            type="button"
            className="w-full bg-secondary px-[16px] py-[13px] font-Poppins text-[12px] font-semibold tracking-[0.14em] text-primary uppercase transition-colors hover:bg-primary hover:text-secondary"
          >
            Checkout
          </button>
          <div className="grid grid-cols-2 gap-[8px]">
            <Link
              to="/products"
              onClick={() => dispatch(closeSidebar())}
              className="inline-flex items-center justify-center border border-secondary/20 px-[12px] py-[11px] font-Poppins text-[11px] font-medium tracking-[0.1em] uppercase transition-colors hover:bg-secondary hover:text-primary"
            >
              Keep Shopping
            </Link>
            <button
              type="button"
              className="inline-flex items-center justify-center border border-secondary/20 px-[12px] py-[11px] font-Poppins text-[11px] font-medium tracking-[0.1em] uppercase transition-colors hover:bg-secondary hover:text-primary"
              onClick={() => dispatch(clearCart())}
            >
              Clear Bag
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
