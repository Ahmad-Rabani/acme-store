import CategorySpotlight from "@/sections/CategorySpotlight";
import Contact from "@/sections/Contact";
import DeliveryPromo from "@/sections/DeliveryPromo";
import DiscountedProducts from "@/sections/DiscountedProducts";
import FeatureCategories from "@/sections/FeatureCategories";
import Hero from "@/sections/Hero";
import PopularProducts from "@/sections/PopularProducts";
import PromoOffers from "@/sections/PromoOffers";
import TrustStrip from "@/sections/TrustStrip";

export default function Home() {
  return (
    <div className="flex w-full flex-col bg-background text-foreground">
      <Hero />
      <TrustStrip />
      <FeatureCategories />
      <PromoOffers />
      <PopularProducts />
      <DeliveryPromo />
      <DiscountedProducts />
      <div className="border-y border-secondary/6 bg-[color-mix(in_srgb,var(--cream-white)_65%,var(--background))]">
        <CategorySpotlight
          categoryId="tools"
          title="Household Tools"
          description="Practical tools for everyday fixes — durable picks that earn their place in the drawer."
        />
      </div>
      <CategorySpotlight
        categoryId="fruits"
        title="Fruits & Vegetables"
        description="Fresh produce and pantry staples, ready for quick meals and weekly restocks."
        limit={6}
      />
      <CategorySpotlight
        categoryId="headphones"
        title="Audio Essentials"
        description="Studio and everyday headphones with standout sound and clean design."
        limit={6}
      />
      <Contact />
    </div>
  );
}
