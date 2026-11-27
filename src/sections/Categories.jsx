import { useEffect, useState } from "react";
import CategoriesCard from "@/componenets/CategoriesCard";
import categories from "@/data/categories";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router";

export default function Categories() {
  const [position, setPosition] = useState(0);
  const [transitionEnabled, setTransitionEnabled] = useState(true);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPosition((current) => current + 1);
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (position !== categories.length) {
      return;
    }

    const timer = window.setTimeout(() => {
      setTransitionEnabled(false);
      setPosition(0);
    }, 600);

    return () => window.clearTimeout(timer);
  }, [position]);

  useEffect(() => {
    if (transitionEnabled) {
      return;
    }

    let secondFrame;
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => {
        setTransitionEnabled(true);
      });
    });

    return () => {
      window.cancelAnimationFrame(firstFrame);
      if (secondFrame !== undefined) {
        window.cancelAnimationFrame(secondFrame);
      }
    };
  }, [transitionEnabled]);

  return (
    <div className="h-full w-full grid grid-rows-[auto_1fr]">
      <div className="w-full flex flex-row justify-between items-start font-Poppins font-extralight text-[6vw]">
        <h1>CATEGORIES</h1>
        <div className="flex flex-col h-full justify-center">
          <Link
            className="flex flex-row items-center justify-between gap-[0.7em] text-[0.4em] border-2 border-background bg-foreground text-background font-light pl-[0.6em] pr-[0.4em] py-[0.2em] mr-[0.5em]"
            to="/categories"
          >
            <h1>View All</h1>
            <ArrowUpRight strokeWidth={1.4} />
          </Link>
        </div>
      </div>
      <div className="@container min-h-0 w-full overflow-hidden">
        <div
          className={`flex h-full w-max translate-x-[calc(var(--reel-position)*-5%)] ${
            transitionEnabled
              ? "transition-transform duration-[600ms] ease-in-out"
              : "transition-none"
          } motion-reduce:transition-none`}
          style={{ "--reel-position": position }}
        >
          {[...categories, ...categories].map((category, index) => (
            <CategoriesCard
              key={`${category.id}-${index}`}
              className="shrink-0 basis-[50cqw] pr-4 sm:basis-[25cqw] lg:basis-[16.666667cqw]"
              category={category}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
