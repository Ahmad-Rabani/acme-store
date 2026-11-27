import { ArrowUpRight, Clock3, PackageCheck, ShieldCheck, Truck } from "lucide-react";
import { Link } from "react-router";

const perks = [
  { icon: Truck, label: "Same-day zones" },
  { icon: PackageCheck, label: "Careful packing" },
  { icon: ShieldCheck, label: "Secure checkout" },
  { icon: Clock3, label: "Daily restocks" },
];

export default function DeliveryPromo() {
  return (
    <section className="w-full px-[clamp(16px,3vw,48px)] py-[clamp(28px,4vw,56px)]">
      <div className="grid overflow-hidden rounded-[22px] bg-secondary text-primary lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-between gap-[28px] px-[clamp(24px,3.2vw,52px)] py-[clamp(28px,4vw,56px)]">
          <div>
            <p className="mb-[12px] inline-flex items-center gap-[8px] rounded-full bg-primary px-[12px] py-[6px] font-Poppins text-[11px] font-semibold tracking-[0.14em] text-secondary uppercase">
              <Truck className="size-[14px]" strokeWidth={1.7} />
              Doorstep ready
            </p>
            <h2 className="max-w-[12ch] font-garamond text-[clamp(36px,4.6vw,58px)] font-medium leading-[0.96] tracking-[-0.03em]">
              Quick Delivery to Your Home
            </h2>
            <p className="mt-[16px] max-w-[40ch] font-Poppins text-[clamp(14px,1.3vw,17px)] font-light leading-relaxed text-primary/65">
              Choose your daily essentials from Century 21st and get special
              offers with reliable shipping straight to your door.
            </p>
          </div>

          <div className="flex flex-col gap-[18px]">
            <div className="grid grid-cols-2 gap-[8px] sm:grid-cols-4">
              {perks.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-[7px] rounded-[12px] border border-primary/15 bg-primary/5 px-[10px] py-[10px] font-Poppins text-[11px] tracking-[0.04em] text-primary/75"
                >
                  <Icon className="size-[14px] shrink-0" strokeWidth={1.7} />
                  {label}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-[10px]">
              <Link
                to="/products"
                className="inline-flex items-center gap-[8px] bg-primary px-[18px] py-[12px] font-Poppins text-[12px] font-semibold tracking-[0.12em] text-secondary uppercase transition-colors duration-200 hover:bg-cream-white"
              >
                Shop Now
                <ArrowUpRight className="size-[14px]" strokeWidth={1.7} />
              </Link>
              <Link
                to="/products/categories"
                className="inline-flex items-center gap-[8px] border border-primary/30 px-[18px] py-[12px] font-Poppins text-[12px] font-medium tracking-[0.12em] text-primary uppercase transition-colors duration-200 hover:bg-primary hover:text-secondary"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        </div>

        <div
          className="min-h-[280px] bg-cover bg-center lg:min-h-full"
          style={{
            backgroundImage:
              'linear-gradient(100deg, color-mix(in srgb, var(--charcoal-black) 45%, transparent), transparent 40%), url("/assets/backdrops/freestocks-VFrcRtEQKL8-unsplash.jpg")',
          }}
          role="img"
          aria-label="Fresh groceries ready for delivery"
        />
      </div>
    </section>
  );
}
