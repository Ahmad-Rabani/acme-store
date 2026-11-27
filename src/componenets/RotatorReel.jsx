import { useEffect, useState } from "react";
import ProductCard from "./ProductCards/ProductCard";

const items = [
  {
    id: 1,
    product: "ghost-costume-character-figure",
    category: "toys",
  },
  { id: 2, product: "slim-fit-t-shirt", category: "shirts" },
  {
    id: 3,
    product: "blonde-figure-with-chick",
    category: "toys",
  },
  {
    id: 4,
    product: "gold-solitaire-ring",
    category: "jewelry",
  },
];

// Travel order: 2 → 4 → 3 → 1 → back to 2
const loop = [2, 4, 3, 1];

// Slot 0 is the visible spot (bottom-left of the screen).
// The other three are off-screen.
const slots = [
  { x: "0vw", y: "0vh" },
  { x: "0vw", y: "100vh" },
  { x: "-100vw", y: "100vh" },
  { x: "-100vw", y: "0vh" },
];

const STEP_MS = 7000;
const MOVE_MS = 700;

export default function RotatorReel() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setStep((s) => s + 1), STEP_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden">
      {items.map((item) => {
        const slot = (loop.indexOf(item.id) + step) % 4;
        const { x, y } = slots[slot];

        return (
          <div
            key={item.id}
            className="absolute bottom-0 left-0 flex items-end justify-start"
            style={{
              transform: `translate(${x}, ${y})`,
              transition: `transform ${MOVE_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`,
              transitionDelay: slot === 0 ? `${MOVE_MS}ms` : "0ms",
            }}
          >
            <ProductCard
              className="m-4 w-[min(18vw,250px)] border-secondary/15 bg-cream-white text-secondary shadow-[0_22px_44px_-20px_rgba(0,0,0,0.55)]"
              productID={item.product}
              category={item.category}
            />
          </div>
        );
      })}
    </div>
  );
}
