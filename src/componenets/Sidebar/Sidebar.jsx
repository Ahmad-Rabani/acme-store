import { useState } from "react";
import { X } from "lucide-react";
import SidebarCart from "./SidebarCart";
import SidebarNav from "./SidebarNav";
import { useDispatch, useSelector } from "react-redux";
import { closeSidebar } from "@/state/sidebar/sidebarSlice";
import usePresence from "@/hooks/usePresence";

export default function Sidebar({ isOpen }) {
  const type = useSelector((state) => state.sidebar.sidebarType); // nav, cart, or null
  const dispatch = useDispatch();

  // Keep the last real type so it survives the reducer resetting to null
  const [sidebarType, setSidebarType] = useState(type);
  if (isOpen && type !== sidebarType) setSidebarType(type);

  const { present, state } = usePresence(isOpen, 300);
  if (!present) return null;

  const placementStyles =
    (sidebarType === "nav" &&
      "justify-self-start translate-x-[0] starting:translate-x-[-100vh] opacity-100 starting:opacity-0 data-[state=closed]:opacity-0 data-[state=closed]:translate-x-[-100vh]") ||
    (sidebarType === "cart" &&
      "justify-self-end starting:translate-x-[100vh] opacity-100 starting:opacity-0");

  return (
    <div
      data-state={state}
      className={`${placementStyles} flex flex-col bg-footer-background text-footer-foreground font-Poppins font-thin border-r border-footer-foreground/20 transition-all duration-300 ease-in-out`}
    >
      <div className="flex flex-row justify-end border-b border-footer-foreground/20 p-[1em]">
        <button
          className="hover:text-current/20 cursor-pointer"
          onClick={() => dispatch(closeSidebar())}
        >
          <X />
        </button>
      </div>
      <div className="text-[8vw]">
        {sidebarType === "nav" && <SidebarNav />}
        {sidebarType === "cart" && <SidebarCart />}
      </div>
    </div>
  );
}
