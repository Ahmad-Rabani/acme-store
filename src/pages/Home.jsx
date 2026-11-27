import HeadphonesSection from "@/sections/CategorySections/HeadphonesSection";
import Categories from "@/sections/Categories";
import Contact from "@/sections/Contact";
import Hero from "@/sections/Hero";

export default function Home() {
  return (
    // PUT 115VW IN THE HEIGHT OF THE SECTION. IN SYNC WITH CategorySectionWrapper.jsx
    <div className="grid w-full grid-rows-[auto_20vw_115vw_700px] bg-background text-foreground gap-[4vw]">
      <Hero />
      <Categories />
      <HeadphonesSection />
      <section className="flex items-center justify-center">
        <h1 className="w-[80vw] text-[6vw] font-light text-center">
          More content coming soon!
        </h1>
      </section>
      <Contact />
    </div>
  );
}
