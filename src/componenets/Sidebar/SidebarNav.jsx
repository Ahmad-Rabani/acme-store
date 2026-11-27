import { useEffect, useRef, useState } from "react";
import categories from "@/data/categories";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { useDispatch } from "react-redux";
import { closeSidebar } from "@/state/sidebar/sidebarSlice";

const navigations = [
  { name: "HOME", to: "/" },
  { name: "STORE", to: "/" },
  { name: "CATEGORIES", to: "/", items: categories },
  {
    name: "DISCOVER",
    to: "/",
    items: [
      { slug: "new", name: "New arrivals" },
      { slug: "sale", name: "On sale" },
      { slug: "best-selling", name: "Best selling" },
      { slug: "fullstars", name: "5-star reviews" },
    ],
  },
  { name: "OFFERS", to: "/" },
];

// Keep in sync with the `duration-300` classes below.
const DURATION = 300;

export default function SidebarNav() {
  // Only one dropdown is open at a time (accordion). Store its name, or null.
  const [openName, setOpenName] = useState(null);
  const scrollerRef = useRef(null);
  const rowRefs = useRef({});
  const dispatch = useDispatch();

  const toggle = (name) =>
    setOpenName((current) => (current === name ? null : name));

  // Whenever a dropdown opens, glide the scroll area so that row sits at the top.
  useEffect(() => {
    const scroller = scrollerRef.current;
    const row = openName ? rowRefs.current[openName] : null;
    if (!scroller || !row) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      scroller.scrollTop = row.offsetTop;
      return;
    }

    const from = scroller.scrollTop;
    const startedAt = performance.now();
    let frame;

    // The target is re-read every frame: panels are still resizing while we
    // scroll, so row.offsetTop and the scrollable range keep changing.
    const step = (now) => {
      const elapsed = now - startedAt;
      const t = Math.min(elapsed / DURATION, 1);
      const eased = 1 - (1 - t) ** 3; // ease-out
      scroller.scrollTop = from + (row.offsetTop - from) * eased;
      // Small buffer so we keep pinning the row until the layout has settled.
      if (elapsed < DURATION + 60) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frame);
  }, [openName]);

  return (
    // The scroll container. `relative` makes row.offsetTop relative to it.
    <div
      ref={scrollerRef}
      className="relative h-[calc(100vh-60px)] min-h-0 overflow-y-auto overscroll-contain scrollbar-thin scrollbar-thumb-transparent"
    >
      <div className="flex flex-col divide-footer-foreground/20 divide-solid divide-y">
        {navigations.map((navigation) => {
          const isOpen = openName === navigation.name;
          const panelId = `nav-panel-${navigation.name}`;

          return (
            <div
              key={navigation.name}
              ref={(element) => {
                rowRefs.current[navigation.name] = element;
              }}
              className="pl-[0.3em]"
            >
              {navigation.items ? (
                <>
                  <button
                    type="button"
                    onClick={() => toggle(navigation.name)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-[0.5em] text-left"
                  >
                    {navigation.name}
                    <ChevronRight
                      strokeWidth={0.5}
                      className={`${isOpen ? "rotate-90" : "rotate-0"} transition-transform duration-300 ease-in-out size-[1em]`} // keep "duration-300" in sync with DURATION
                    />
                  </button>

                  {/* grid-rows 0fr -> 1fr animates height without measuring it */}
                  <div
                    id={panelId}
                    aria-hidden={!isOpen}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out motion-reduce:transition-none ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="pl-[0.5em] flex flex-col">
                        {navigation.items.map((navigationItem) => (
                          <Link
                            key={navigationItem.id ?? navigationItem.slug}
                            className="text-[0.5em] flex flex-row items-center gap-[0.5em]"
                            to={
                              navigationItem.to ??
                              `/products/${navigationItem.slug}`
                            }
                            onClick={() => dispatch(closeSidebar())}
                          >
                            <ArrowUpRight
                              className="size-[1em]"
                              strokeWidth={0.5}
                            />
                            {navigationItem.label ?? navigationItem.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <Link
                  className="flex flex-row justify-between items-center"
                  to={navigation.to}
                  onClick={() => dispatch(closeSidebar())}
                >
                  <h1>{navigation.name}</h1>
                  <ArrowUpRight className="size-[1em]" strokeWidth={0.5} />
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
