import { useState } from "react";
import { X } from "lucide-react";
import SidebarCart from "./SidebarCart";
import SidebarNav from "./SidebarNav";
import { useDispatch, useSelector } from "react-redux";
import { closeSidebar } from "@/state/sidebar/sidebarSlice";
import usePresence from "@/hooks/usePresence";

export default function Sidebar({ isOpen }) {
  const type = useSelector((state) => state.sidebar.sidebarType);
  const dispatch = useDispatch();

  const [sidebarType, setSidebarType] = useState(type);
  if (isOpen && type !== sidebarType) setSidebarType(type);

  const { present, state } = usePresence(isOpen, 300);
  if (!present) return null;

  const isNav = sidebarType === "nav";
  const placementStyles = isNav
    ? "justify-self-start translate-x-0 starting:-translate-x-full data-[state=closed]:-translate-x-full"
    : "justify-self-end translate-x-0 starting:translate-x-full data-[state=closed]:translate-x-full";

  return (
    <aside
      data-state={state}
      className={`${placementStyles} flex h-full w-[min(100vw,420px)] flex-col bg-cream-white text-secondary shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out`}
    >
      <div className="flex items-center justify-between border-b border-secondary/10 px-[18px] py-[16px]">
        <div>
          <p className="font-Poppins text-[11px] font-medium tracking-[0.16em] uppercase text-secondary/45">
            {isNav ? "Menu" : "Your bag"}
          </p>
          <h2 className="mt-[4px] font-garamond text-[28px] leading-none tracking-[-0.02em]">
            {isNav ? "Navigate" : "Cart"}
          </h2>
        </div>
        <button
          type="button"
          aria-label="Close sidebar"
          className="inline-flex size-[36px] items-center justify-center rounded-full border border-secondary/15 transition-colors hover:bg-secondary hover:text-primary"
          onClick={() => dispatch(closeSidebar())}
        >
          <X className="size-[16px]" strokeWidth={1.8} />
        </button>
      </div>

      <div className="min-h-0 flex-1 overflow-hidden">
        {sidebarType === "nav" && <SidebarNav />}
        {sidebarType === "cart" && <SidebarCart />}
      </div>
    </aside>
  );
}
