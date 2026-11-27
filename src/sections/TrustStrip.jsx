import { Headphones, RefreshCcw, ShieldCheck, Truck } from "lucide-react";

const items = [
  {
    icon: Truck,
    title: "Free Shipping",
    text: "On orders over $50",
  },
  {
    icon: RefreshCcw,
    title: "Easy Returns",
    text: "7-day hassle-free swaps",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    text: "Encrypted checkout always",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    text: "We’re here when you need us",
  },
];

export default function TrustStrip() {
  return (
    <section className="w-full border-b border-secondary/8 bg-cream-white px-[clamp(16px,3vw,48px)] py-[18px]">
      <div className="grid grid-cols-2 gap-[12px] lg:grid-cols-4 lg:gap-[18px]">
        {items.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="flex items-start gap-[12px] rounded-[14px] border border-secondary/8 bg-background px-[14px] py-[14px]"
          >
            <span className="inline-flex size-[40px] shrink-0 items-center justify-center rounded-full bg-primary text-secondary">
              <Icon className="size-[18px]" strokeWidth={1.7} />
            </span>
            <div>
              <p className="font-Poppins text-[13px] font-semibold tracking-[0.02em] text-secondary">
                {title}
              </p>
              <p className="mt-[2px] font-Poppins text-[12px] text-secondary/55">
                {text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
