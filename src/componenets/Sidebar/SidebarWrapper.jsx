import usePresence from "@/hooks/usePresence";
import { closeSidebar } from "@/state/sidebar/sidebarSlice";
import { useDispatch } from "react-redux";

export default function SidebarWrapper({ children, isOpen }) {
  const dispatch = useDispatch();
  const { present, state } = usePresence(isOpen, 600);
  if (!present) return null;

  const handleClickOutside = (e) => {
    if (e.target !== e.currentTarget) return;
    dispatch(closeSidebar());
  };

  return (
    <div
      data-state={state}
      className="absolute grid z-50 inset-0 w-screen h-screen backdrop-blur-[10px] starting:backdrop-blur-[0px] data-[state=closed]:backdrop-blur-[0px] transition-all duration-600 ease-in-out"
      onClick={handleClickOutside}
    >
      {children}
    </div>
  );
}
