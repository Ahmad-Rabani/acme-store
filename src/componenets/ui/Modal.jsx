import { closeModal } from "@/state/modal/modalSlice";
import { X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import AuthForm from "@/componenets/AuthForm";
import usePresence from "@/hooks/usePresence";
import { useState } from "react";

export default function Modal({ isOpen }) {
  const type = useSelector((state) => state.modal.modalType);
  const dispatch = useDispatch();

  const [modalType, setModalType] = useState(type);
  if (isOpen && type !== modalType) setModalType(modalType);

  const { present, state } = usePresence(isOpen, 600);
  if (!present) return null;

  return (
    <div
      data-state={state}
      className="flex flex-col border-2 bg-secondary text-primary text-[2vw] translate-y-0 opacity-100 starting:translate-y-100 starting:opacity-0 transition-all duration-300 data-[state=closed]:translate-y-100 data-[state=closed]:opacity-0"
    >
      <button
        className="flex flex-row justify-end w-full p-[0.3em] cursor-pointer text-current hover:text-current/70"
        onClick={() => dispatch(closeModal())}
      >
        <X />
      </button>
      {(modalType === "auth" ? <AuthForm isOpen={state} /> : null) ||
        (modalType === "addToCart" ? (
          <div className="flex flex-col px-[1em] pb-[1em]">
            <h1 className="w-full">Hello How are you, what's your name</h1>
          </div>
        ) : null)}
    </div>
  );
}
