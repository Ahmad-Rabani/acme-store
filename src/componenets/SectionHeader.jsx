import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";
import { twMerge } from "cn";

export default function SectionHeader({
  eyebrow,
  title,
  description,
  actionLabel = "View All",
  actionTo,
  className,
}) {
  return (
    <div
      className={twMerge(
        "flex flex-col gap-[14px] md:flex-row md:items-end md:justify-between",
        className,
      )}
    >
      <div className="max-w-[680px]">
        {eyebrow ? (
          <p className="mb-[8px] font-Poppins text-[11px] font-medium tracking-[0.18em] text-secondary/45 uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-garamond text-[clamp(30px,3.8vw,46px)] font-medium leading-[1.05] tracking-[-0.03em] text-secondary">
          {title}
        </h2>
        {description ? (
          <p className="mt-[12px] max-w-[52ch] font-Poppins text-[clamp(13px,1.2vw,16px)] font-light leading-relaxed text-secondary/60">
            {description}
          </p>
        ) : null}
      </div>

      {actionTo ? (
        <Link
          to={actionTo}
          className="inline-flex shrink-0 items-center gap-[8px] self-start bg-secondary px-[16px] py-[11px] font-Poppins text-[12px] font-medium tracking-[0.12em] text-primary uppercase transition-colors duration-200 hover:bg-primary hover:text-secondary md:self-auto"
        >
          {actionLabel}
          <ArrowUpRight className="size-[14px]" strokeWidth={1.7} />
        </Link>
      ) : null}
    </div>
  );
}
