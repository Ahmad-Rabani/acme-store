import usePresence from "@/hooks/usePresence";
import { closeModal } from "@/state/modal/modalSlice";
import { useDispatch } from "react-redux";

export default function ModalWrapper({ children, isOpen }) {
  const dispatch = useDispatch();
  const { present, state } = usePresence(isOpen, 600);
  if (!present) return null;

  const handleClickOutside = (e) => {
    if (e.target !== e.currentTarget) return;
    dispatch(closeModal());
  };

  return (
    <div
      data-state={state}
      className="absolute z-40 inset-0 flex justify-center items-center w-screen h-screen backdrop-blur-[10px] starting:backdrop-blur-[0px] data-[state=closed]:backdrop-blur-[0px] transition-all duration-600 ease-in-out"
      onClick={handleClickOutside}
    >
      {children}
    </div>
  );
}
