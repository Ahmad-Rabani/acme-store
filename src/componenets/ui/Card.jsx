import { twMerge } from "cn";

export default function Card({ children, className, ...props }) {
  return (
    <div
      {...props}
      className={twMerge(
        "shrink-0 border border-card-foreground/15 bg-card-background font-[350] text-card-foreground shadow-[0_18px_40px_-28px_rgba(0,0,0,0.45)] transition-[transform,box-shadow,border-color] duration-400 ease-out",
        className,
      )}
    >
      {children}
    </div>
  );
}
