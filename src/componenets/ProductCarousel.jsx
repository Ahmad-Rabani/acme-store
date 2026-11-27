import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "@/componenets/ProductCards/ProductCard";
import { twMerge } from "cn";

const GAP = 14;
const DRAG_THRESHOLD = 8;

function isInteractiveTarget(target) {
  if (!(target instanceof Element)) return false;
  return Boolean(
    target.closest("button, a, input, textarea, select, label, [role='button']"),
  );
}

export default function ProductCarousel({
  items,
  className,
  cardClassName = "w-[min(72vw,240px)] shrink-0 rounded-[14px] bg-cream-white sm:w-[220px] lg:w-[240px]",
}) {
  const [slides, setSlides] = useState(items);
  const [offset, setOffset] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [cardWidth, setCardWidth] = useState(240);

  const trackRef = useRef(null);
  const viewportRef = useRef(null);
  const offsetRef = useRef(0);
  const lockedRef = useRef(false);
  const dragRef = useRef({
    active: false,
    dragging: false,
    startX: 0,
    startOffset: 0,
    pointerId: null,
  });
  const suppressClickRef = useRef(false);

  useEffect(() => {
    setSlides(items);
    setOffset(0);
    offsetRef.current = 0;
    setAnimate(false);
  }, [items]);

  useEffect(() => {
    offsetRef.current = offset;
  }, [offset]);

  useEffect(() => {
    const node = trackRef.current?.firstElementChild;
    if (!node) return;

    function measure() {
      const width = node.getBoundingClientRect().width;
      if (width > 0) setCardWidth(width);
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [slides]);

  const step = cardWidth + GAP;

  function finishNext() {
    setAnimate(false);
    setSlides((current) => {
      if (current.length < 2) return current;
      const [first, ...rest] = current;
      return [...rest, first];
    });
    setOffset(0);
    offsetRef.current = 0;
    lockedRef.current = false;
    window.requestAnimationFrame(() => setAnimate(true));
  }

  function startPrev() {
    setAnimate(false);
    setSlides((current) => {
      if (current.length < 2) return current;
      const last = current[current.length - 1];
      return [last, ...current.slice(0, -1)];
    });
    setOffset(-step);
    offsetRef.current = -step;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setAnimate(true);
        setOffset(0);
        offsetRef.current = 0;
        lockedRef.current = false;
      });
    });
  }

  function goNext() {
    if (lockedRef.current || slides.length < 2) return;
    lockedRef.current = true;
    setAnimate(true);
    setOffset(-step);
    offsetRef.current = -step;
  }

  function goPrev() {
    if (lockedRef.current || slides.length < 2) return;
    lockedRef.current = true;
    startPrev();
  }

  function onTransitionEnd(event) {
    if (event.target !== trackRef.current) return;
    if (event.propertyName !== "transform") return;
    if (offsetRef.current === -step) finishNext();
    else lockedRef.current = false;
  }

  function onPointerDown(event) {
    if (lockedRef.current) return;
    if (event.button != null && event.button !== 0) return;
    if (isInteractiveTarget(event.target)) return;

    dragRef.current = {
      active: true,
      dragging: false,
      startX: event.clientX,
      startOffset: offsetRef.current,
      pointerId: event.pointerId,
    };
  }

  function onPointerMove(event) {
    if (!dragRef.current.active) return;

    const delta = event.clientX - dragRef.current.startX;

    if (!dragRef.current.dragging) {
      if (Math.abs(delta) < DRAG_THRESHOLD) return;
      dragRef.current.dragging = true;
      setIsDragging(true);
      setAnimate(false);
      viewportRef.current?.setPointerCapture?.(event.pointerId);
    }

    const next = dragRef.current.startOffset + delta;
    setOffset(next);
    offsetRef.current = next;
  }

  function endDrag(event) {
    if (!dragRef.current.active) return;

    const wasDragging = dragRef.current.dragging;
    dragRef.current.active = false;
    dragRef.current.dragging = false;
    setIsDragging(false);

    try {
      viewportRef.current?.releasePointerCapture?.(dragRef.current.pointerId);
    } catch {
      // ignore capture errors
    }

    if (!wasDragging) return;

    suppressClickRef.current = true;
    const delta = offsetRef.current - dragRef.current.startOffset;
    if (Math.abs(delta) > step * 0.25) {
      if (delta < 0) goNext();
      else goPrev();
    } else {
      setAnimate(true);
      setOffset(0);
      offsetRef.current = 0;
    }
  }

  function onClickCapture(event) {
    if (!suppressClickRef.current) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClickRef.current = false;
  }

  if (!slides.length) {
    return (
      <p className="py-[24px] text-center font-Poppins text-[14px] text-secondary/55">
        No products in this filter yet.
      </p>
    );
  }

  return (
    <div className={twMerge("relative", className)}>
      <div className="mb-[12px] flex justify-end gap-[8px]">
        <button
          type="button"
          aria-label="Previous products"
          onClick={goPrev}
          className="inline-flex size-[36px] items-center justify-center rounded-full border border-secondary/15 bg-cream-white text-secondary transition-colors hover:bg-secondary hover:text-primary"
        >
          <ChevronLeft className="size-[16px]" strokeWidth={1.8} />
        </button>
        <button
          type="button"
          aria-label="Next products"
          onClick={goNext}
          className="inline-flex size-[36px] items-center justify-center rounded-full border border-secondary/15 bg-cream-white text-secondary transition-colors hover:bg-secondary hover:text-primary"
        >
          <ChevronRight className="size-[16px]" strokeWidth={1.8} />
        </button>
      </div>

      <div
        ref={viewportRef}
        className={`overflow-hidden ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
      >
        <div
          ref={trackRef}
          className="flex w-max touch-pan-y will-change-transform"
          onTransitionEnd={onTransitionEnd}
          style={{
            gap: `${GAP}px`,
            transform: `translate3d(${offset}px, 0, 0)`,
            transition:
              animate && !isDragging
                ? "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "none",
          }}
        >
          {slides.map((product) => (
            <ProductCard
              key={`${product.category}-${product.id}`}
              category={product.category}
              productID={product.id}
              className={cardClassName}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
