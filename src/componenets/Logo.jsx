import { Link } from "react-router";
import "./Logo.css";
import { twMerge } from "cn";

function Logo({ className }) {
  return (
    <Link
      to="/"
      className={twMerge(
        "h-full pl-[20%] flex flex-row items-center justify-center text-[clamp(16px,1.5vw,30px)] font-extralight font-Poppins hover:scale-[1.2] hover:text-current/60 transition-all duration-300",
        className,
      )}
    >
      CENTURY21.
      <span className="text-[0.4em] -translate-y-[0.9em] -translate-x-[0.35em] font-light">
        st
      </span>
    </Link>
  );
}

export default Logo;
