import { ArrowUpRight, Percent, Sparkles } from "lucide-react";
import { Link } from "react-router";

const offers = [
  {
    id: "fresh",
    eyebrow: "Weekend deal",
    title: "Save up to 35% on Fresh Finds",
    text: "Fruits, vegetables, and pantry staples with limited-time markdowns.",
    to: "/products/fruits",
    cta: "Shop Fresh",
    icon: Percent,
    tone: "bg-primary text-secondary",
    media: "/assets/category-backdrops/fruits.webp",
  },
  {
    id: "wear",
    eyebrow: "New drop",
    title: "Wear & Charms — Just Landed",
    text: "Explore shirts, sneakers, and jewelry curated for everyday style.",
    to: "/products/shirts",
    cta: "Explore Wear",
    icon: Sparkles,
    tone: "bg-secondary text-primary",
    media: "/assets/category-backdrops/shirts.webp",
  },
];

export default function PromoOffers() {
  return (
    <section className="w-full px-[clamp(16px,3vw,48px)] py-[clamp(24px,3vw,40px)]">
      <div className="grid gap-[14px] lg:grid-cols-2">
        {offers.map((offer) => {
          const Icon = offer.icon;
          return (
            <Link
              key={offer.id}
              to={offer.to}
              className={`group relative overflow-hidden rounded-[20px] ${offer.tone}`}
            >
              <div
                className="absolute inset-0 opacity-35 transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage: `linear-gradient(120deg, rgba(0,0,0,0.35), transparent 55%), url("${offer.media}")`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <div className="relative flex min-h-[210px] flex-col justify-between gap-[18px] p-[clamp(20px,2.5vw,32px)]">
                <div>
                  <p className="mb-[10px] inline-flex items-center gap-[7px] rounded-full bg-black/10 px-[10px] py-[5px] font-Poppins text-[11px] font-medium tracking-[0.14em] uppercase">
                    <Icon className="size-[13px]" strokeWidth={1.7} />
                    {offer.eyebrow}
                  </p>
                  <h3 className="max-w-[16ch] font-garamond text-[clamp(28px,3vw,40px)] leading-[1.02] tracking-[-0.03em]">
                    {offer.title}
                  </h3>
                  <p className="mt-[10px] max-w-[36ch] font-Poppins text-[14px] font-light leading-relaxed opacity-75">
                    {offer.text}
                  </p>
                </div>
                <span className="inline-flex w-fit items-center gap-[8px] bg-cream-white px-[14px] py-[10px] font-Poppins text-[12px] font-semibold tracking-[0.12em] text-secondary uppercase">
                  {offer.cta}
                  <ArrowUpRight className="size-[14px]" strokeWidth={1.7} />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
