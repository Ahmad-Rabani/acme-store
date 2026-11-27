import { ChevronDown } from "lucide-react";

export default function HeaderDropdownButton({
  className,
  children,
  label,
  isArrowRotated,
  onMouseEnter,
  onMouseLeave,
  onClick,
}) {
  return (
    <div
      className="flex items-center"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <button type="button" className={className} onClick={onClick}>
        {label}
        <ChevronDown
          aria-hidden="true"
          className={`size-[1em] shrink-0 transition-transform duration-150 ${
            isArrowRotated ? "-rotate-90" : "rotate-0"
          }`}
        />
      </button>
      {children}
    </div>
  );
}
