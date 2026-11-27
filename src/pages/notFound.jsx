import { Link } from "react-router";
import { ArrowUpRight, Home } from "lucide-react";

export default function notFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center px-[clamp(16px,3vw,48px)] py-[clamp(40px,6vw,80px)]">
      <div className="w-full max-w-[720px] overflow-hidden rounded-[22px] border border-secondary/10 bg-cream-white text-center">
        <div className="bg-secondary px-[24px] py-[28px] text-primary">
          <p className="font-Poppins text-[11px] font-medium tracking-[0.18em] uppercase text-primary/55">
            Error
          </p>
          <h1 className="mt-[8px] font-garamond text-[clamp(64px,12vw,120px)] leading-none tracking-[-0.04em]">
            404
          </h1>
        </div>

        <div className="px-[24px] py-[28px]">
          <h2 className="font-garamond text-[clamp(28px,3.5vw,40px)] leading-[1.05]">
            Page not found
          </h2>
          <p className="mx-auto mt-[12px] max-w-[42ch] font-Poppins text-[14px] font-light leading-relaxed text-secondary/60">
            That route doesn’t exist in the Century 21st store. Head home or
            jump back into the catalog.
          </p>

          <div className="mt-[22px] flex flex-wrap items-center justify-center gap-[10px]">
            <Link
              to="/"
              className="inline-flex items-center gap-[8px] bg-secondary px-[16px] py-[12px] font-Poppins text-[12px] font-semibold tracking-[0.12em] text-primary uppercase transition-colors hover:bg-primary hover:text-secondary"
            >
              <Home className="size-[14px]" strokeWidth={1.7} />
              Go Home
            </Link>
            <Link
              to="/products"
              className="inline-flex items-center gap-[8px] border border-secondary/20 px-[16px] py-[12px] font-Poppins text-[12px] font-medium tracking-[0.12em] uppercase transition-colors hover:bg-secondary hover:text-primary"
            >
              Browse Store
              <ArrowUpRight className="size-[14px]" strokeWidth={1.7} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
