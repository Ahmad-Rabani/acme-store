import { useEffect, useRef, useState } from "react";
import categories from "@/data/categories";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { useDispatch } from "react-redux";
import { closeSidebar } from "@/state/sidebar/sidebarSlice";
import { openModal, setAuthType } from "@/state/modal/modalSlice";

const navigations = [
  { name: "Home", to: "/" },
  { name: "Store", to: "/products" },
  { name: "Categories", to: "/products/categories", items: categories },
  {
    name: "Discover",
    to: "/products",
    items: [
      { slug: "new", name: "New arrivals", to: "/products" },
      { slug: "sale", name: "On sale", to: "/products" },
      { slug: "best-selling", name: "Best selling", to: "/products" },
      { slug: "fullstars", name: "5-star reviews", to: "/products" },
    ],
  },
  { name: "Offers", to: "/products" },
  { name: "Contact", to: "/#contact" },
];

const DURATION = 300;

export default function SidebarNav() {
  const [openName, setOpenName] = useState(null);
  const scrollerRef = useRef(null);
  const rowRefs = useRef({});
  const dispatch = useDispatch();

  const toggle = (name) =>
    setOpenName((current) => (current === name ? null : name));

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

    const step = (now) => {
      const elapsed = now - startedAt;
      const t = Math.min(elapsed / DURATION, 1);
      const eased = 1 - (1 - t) ** 3;
      scroller.scrollTop = from + (row.offsetTop - from) * eased;
      if (elapsed < DURATION + 60) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frame);
  }, [openName]);

  return (
    <div className="flex h-full flex-col">
      <div
        ref={scrollerRef}
        className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain px-[8px] py-[8px]"
      >
        <div className="flex flex-col gap-[4px]">
          {navigations.map((navigation) => {
            const isOpen = openName === navigation.name;
            const panelId = `nav-panel-${navigation.name}`;

            return (
              <div
                key={navigation.name}
                ref={(element) => {
                  rowRefs.current[navigation.name] = element;
                }}
                className="rounded-[12px] border border-transparent"
              >
                {navigation.items ? (
                  <>
                    <button
                      type="button"
                      onClick={() => toggle(navigation.name)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className={`flex w-full items-center justify-between gap-[12px] rounded-[12px] px-[14px] py-[14px] text-left font-Poppins text-[15px] font-medium tracking-[0.04em] transition-colors ${
                        isOpen
                          ? "bg-secondary text-primary"
                          : "hover:bg-secondary/5"
                      }`}
                    >
                      {navigation.name}
                      <ChevronRight
                        strokeWidth={1.7}
                        className={`size-[16px] transition-transform duration-300 ${
                          isOpen ? "rotate-90" : "rotate-0"
                        }`}
                      />
                    </button>

                    <div
                      id={panelId}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <div className="flex flex-col gap-[2px] px-[8px] pt-[4px] pb-[8px]">
                          {navigation.items.map((navigationItem) => (
                            <Link
                              key={navigationItem.id ?? navigationItem.slug}
                              className="flex items-center gap-[10px] rounded-[10px] px-[12px] py-[10px] font-Poppins text-[13px] text-secondary/75 transition-colors hover:bg-primary/25 hover:text-secondary"
                              to={
                                navigationItem.to ??
                                `/products/${navigationItem.slug ?? navigationItem.id}`
                              }
                              onClick={() => dispatch(closeSidebar())}
                            >
                              {navigationItem.icon ? (
                                <img
                                  src={navigationItem.icon}
                                  alt=""
                                  className="size-[22px] object-contain"
                                />
                              ) : (
                                <ArrowUpRight
                                  className="size-[14px]"
                                  strokeWidth={1.7}
                                />
                              )}
                              {navigationItem.label ?? navigationItem.name}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <Link
                    className="flex items-center justify-between rounded-[12px] px-[14px] py-[14px] font-Poppins text-[15px] font-medium tracking-[0.04em] transition-colors hover:bg-secondary/5"
                    to={navigation.to}
                    onClick={() => dispatch(closeSidebar())}
                  >
                    {navigation.name}
                    <ArrowUpRight className="size-[16px]" strokeWidth={1.7} />
                  </Link>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="border-t border-secondary/10 px-[16px] py-[14px]">
        <button
          type="button"
          className="w-full bg-secondary px-[16px] py-[12px] font-Poppins text-[12px] font-semibold tracking-[0.12em] text-primary uppercase transition-colors hover:bg-primary hover:text-secondary"
          onClick={() => {
            dispatch(closeSidebar());
            dispatch(openModal("auth"));
            dispatch(setAuthType("signin"));
          }}
        >
          Sign In
        </button>
      </div>
    </div>
  );
}
