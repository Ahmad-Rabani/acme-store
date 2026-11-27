import RotatorReel from "@/componenets/RotatorReel";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

export default function Hero() {
  return (
    <section
      className="hero-section relative isolate flex h-[calc(100dvh-(2vw+80px))] min-h-[480px] flex-row justify-end overflow-hidden"
      style={{
        ["--hero-image"]:
          'url("/assets/backdrops/pexels-shvetsa-3962292.jpg")',
      }}
    >
      <style>{`
        @keyframes heroFadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes heroImageSettle {
          from { transform: scale(1.07); }
          to { transform: scale(1); }
        }
        .hero-section::before {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 0;
          background-image: var(--hero-image);
          background-size: cover;
          background-position: center bottom;
          background-repeat: no-repeat;
          animation: heroImageSettle 1.9s cubic-bezier(0.22, 1, 0.36, 1) both;
          will-change: transform;
        }
        .hero-section::after {
          content: "";
          position: absolute;
          inset: 0;
          z-index: 1;
          pointer-events: none;
          background:
            linear-gradient(
              90deg,
              transparent 0%,
              transparent 38%,
              color-mix(in srgb, var(--cream-white) 22%, transparent) 58%,
              color-mix(in srgb, var(--cream-white) 72%, transparent) 78%,
              color-mix(in srgb, var(--cream-white) 90%, transparent) 100%
            ),
            linear-gradient(
              180deg,
              color-mix(in srgb, var(--charcoal-black) 16%, transparent) 0%,
              transparent 26%,
              transparent 74%,
              color-mix(in srgb, var(--charcoal-black) 20%, transparent) 100%
            );
        }
        .hero-reveal {
          animation: heroFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .hero-reveal-1 { animation-delay: 0.08s; }
        .hero-reveal-2 { animation-delay: 0.2s; }
        .hero-reveal-3 { animation-delay: 0.32s; }
        .hero-reveal-4 { animation-delay: 0.44s; }
        @media (prefers-reduced-motion: reduce) {
          .hero-section::before,
          .hero-reveal {
            animation: none !important;
          }
        }
      `}</style>

      <div className="absolute inset-0 z-[2]">
        <RotatorReel />
      </div>

      <div className="relative z-[3] flex h-full w-[min(40vw,520px)] shrink-0 max-md:w-full max-md:bg-[color-mix(in_srgb,var(--cream-white)_92%,transparent)] max-md:backdrop-blur-md">
        <div className="flex h-full w-full flex-col justify-between gap-[18px] px-[clamp(24px,3vw,48px)] pt-[clamp(28px,4vw,56px)] pb-[clamp(24px,3.5vw,40px)] text-secondary">
          <div className="flex flex-col gap-[clamp(18px,2.2vw,36px)] pt-[min(2vw,24px)]">
            <p className="hero-reveal hero-reveal-1 font-Poppins text-[min(2.2vw,12px)] font-medium tracking-[0.22em] text-secondary/65">
              <span className="inline-block border-b border-secondary/25 pb-[0.4em]">
                THE CENTURY 21<sup className="tracking-normal">ST</sup> STORE
              </span>
            </p>

            <h1 className="hero-reveal hero-reveal-2 font-garamond text-left text-[clamp(40px,5.2vw,72px)] font-light italic leading-[0.92] tracking-[-0.03em]">
              Good things,
              <br />
              found{" "}
              <span className="not-italic font-normal tracking-[-0.04em]">
                here
              </span>
              .
            </h1>
          </div>

          <div className="hero-reveal hero-reveal-3 flex flex-col gap-[14px] border-y border-secondary/15 py-[clamp(16px,1.6vw,24px)]">
            <p className="max-w-[34ch] text-left font-Poppins text-[clamp(14px,1.4vw,19px)] font-light leading-[1.45] text-secondary/75">
              Everyday essentials, thoughtful gifts, and small surprises — from
              anywhere in the world to your door in a few taps.
            </p>
            <p className="font-Poppins text-[min(2vw,11px)] font-medium tracking-[0.18em] text-secondary/55">
              WEAR · PANTRY · CHARMS · MORE
            </p>
          </div>

          <Link
            to="/products"
            className="hero-reveal hero-reveal-4 group relative inline-flex h-[54px] w-full shrink-0 items-center justify-center gap-[14px] overflow-hidden bg-primary px-[22px] text-secondary transition-[border-radius,transform,box-shadow] duration-500 ease-out hover:rounded-full hover:shadow-[0_16px_40px_-18px_rgba(0,0,0,0.45)] active:scale-[0.985]"
          >
            <span className="relative flex h-[1.2em] items-center overflow-hidden font-Poppins text-[clamp(15px,1.5vw,20px)] font-medium tracking-[0.16em]">
              <span className="block leading-none transition-transform duration-500 ease-out group-hover:-translate-y-[120%]">
                SHOP NOW
              </span>
              <span className="absolute inset-0 flex items-center justify-center translate-y-[120%] leading-none transition-transform duration-500 ease-out group-hover:translate-y-0">
                SHOP NOW
              </span>
            </span>
            <span className="inline-flex size-[34px] shrink-0 items-center justify-center rounded-full bg-secondary text-primary transition-transform duration-500 ease-out group-hover:rotate-45 group-hover:scale-105">
              <ArrowUpRight className="size-[17px]" strokeWidth={1.75} />
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(110deg,transparent_20%,color-mix(in_srgb,var(--cream-white)_50%,transparent)_50%,transparent_80%)] opacity-0 transition-all duration-700 group-hover:translate-x-full group-hover:opacity-100"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
