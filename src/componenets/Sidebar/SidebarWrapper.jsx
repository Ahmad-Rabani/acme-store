import usePresence from "@/hooks/usePresence";
import { closeSidebar } from "@/state/sidebar/sidebarSlice";
import { useDispatch } from "react-redux";

export default function SidebarWrapper({ children, isOpen }) {
  const dispatch = useDispatch();
  const { present, state } = usePresence(isOpen, 300);
  if (!present) return null;

  const handleClickOutside = (e) => {
    if (e.target !== e.currentTarget) return;
    dispatch(closeSidebar());
  };

  return (
    <div
      data-state={state}
      className="absolute inset-0 z-50 grid h-screen w-screen bg-secondary/25 backdrop-blur-[8px] transition-[backdrop-filter,background-color] duration-300 ease-out starting:bg-secondary/0 starting:backdrop-blur-0 data-[state=closed]:bg-secondary/0 data-[state=closed]:backdrop-blur-0"
      onClick={handleClickOutside}
    >
      {children}
    </div>
  );
}
