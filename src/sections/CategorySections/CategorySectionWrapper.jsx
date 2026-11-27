import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

export default function CategorySectionWrapper({
  category,
  categoryDescription,
  children,
}) {
  return (
    /**
     * 10vw for the category Heading.
     * 5vw for the "View All" link.
     * auto (100vw) for the product cards Grid.
     * 10vw + 5vw + 100vw = 115vw
     * 115vw / 3 rows = 38.33vw Height per row of 2 Large Cards.
     * 38.33vw / 2 columns = 19.16vw per Card Width.
     * PUT 115VW IN THE HEIGHT OF THE SECTION.
     */
    <div className="grid grid-rows-[10vw_5vw_auto] text-[7vw] font-Poppins">
      <div className="flex flex-row justify-between">
        <div className="h-full font-extralight">
          {category.label.toUpperCase()}
        </div>
        <div className="h-full flex flex-col justify-center">
          <Link
            className="text-[0.3em] h-[1.45em] mr-[0.3em] gap-[0.2em] text-foreground border-b-[0.1em] flex flex-row"
            to={category.to}
          >
            <p>{"View All"}</p>
            <ArrowUpRight
              strokeWidth={"0.05em"}
              className="h-full w-auto aspect-square"
            />
          </Link>
        </div>
      </div>
      <div className="flex flex-col justify-start pl-[0.5em] text-[0.2em] text-current/70">
        {categoryDescription}
      </div>
      <div className="grid grid-cols-2 grid-rows-3 gap-4">{children}</div>
    </div>
  );
}
