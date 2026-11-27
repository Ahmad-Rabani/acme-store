import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  ArrowUpRight,
  Percent,
  Sparkles,
  Star,
  TrendingUp,
} from "lucide-react";

import categories from "@/data/categories";
import products from "@/data/products";
import { getTagsByCategory } from "@/data/tags";
import { twMerge } from "cn";

function getProductThumbnail(categoryId, productId) {
  const product = products[categoryId]?.find((item) => item.id === productId);
  return product?.images?.[0]?.files?.[0]?.thumbnail ?? null;
}

function getCategoryPreviews(categoryId, limit = 6) {
  return (products[categoryId] ?? []).slice(0, limit).map((product) => ({
    id: product.id,
    name: product.name,
    thumbnail: product.images?.[0]?.files?.[0]?.thumbnail ?? null,
    price: product.price,
    discountRate: product.discountRate,
  }));
}

function getDiscountedPreviews(limit = 8) {
  return Object.entries(products)
    .flatMap(([categoryId, list]) =>
      list
        .filter(
          (product) =>
            typeof product.discountRate === "number" &&
            product.discountRate > 0,
        )
        .map((product) => ({
          id: product.id,
          categoryId,
          name: product.name,
          thumbnail: product.images?.[0]?.files?.[0]?.thumbnail ?? null,
          price: product.price,
          discountRate: product.discountRate,
        })),
    )
    .slice(0, limit);
}

function getFeaturedPreviews(limit = 8) {
  const preferred = [
    "toys",
    "shirts",
    "jewelry",
    "headphones",
    "sneakers",
    "fruits",
  ];
  const picks = [];

  for (const categoryId of preferred) {
    const first = products[categoryId]?.[0];
    if (!first) continue;
    picks.push({
      id: first.id,
      categoryId,
      name: first.name,
      thumbnail: first.images?.[0]?.files?.[0]?.thumbnail ?? null,
      price: first.price,
    });
    if (picks.length >= limit) break;
  }

  return picks;
}

const menus = {
  category: {
    cta: { name: "View all categories", to: "/products/categories" },
    items: categories,
  },
  discover: {
    basePath: "/discover",
    cta: { name: "Explore the store", to: "/products" },
    items: [
      {
        id: "new",
        label: "New arrivals",
        description: "Fresh drops across the store",
        Icon: Sparkles,
        to: "/discover/new",
      },
      {
        id: "sale",
        label: "On sale",
        description: "Limited-time markdowns",
        Icon: Percent,
        to: "/discover/sale",
      },
      {
        id: "best-selling",
        label: "Best selling",
        description: "Most-loved picks right now",
        Icon: TrendingUp,
        to: "/discover/best-selling",
      },
      {
        id: "fullstars",
        label: "5-star reviews",
        description: "Shopper favorites",
        Icon: Star,
        to: "/discover/fullstars",
      },
    ],
  },
};

const scrollListClass =
  "scrollbar min-h-0 overflow-y-auto overscroll-contain [--scrollbar-track:transparent] [--scrollbar-thumb:currentColor]";

function PreviewTile({ to, thumbnail, name, meta }) {
  return (
    <Link
      to={to}
      className="group/tile flex flex-col overflow-hidden rounded-[0.35em] border border-current/10 bg-background/40 transition-all duration-300 hover:-translate-y-[2px] hover:border-current/25 hover:shadow-[0_12px_28px_-18px_rgba(0,0,0,0.45)]"
    >
      <div
        className="aspect-square bg-[color-mix(in_srgb,var(--cream-white)_80%,transparent)] bg-contain bg-center bg-no-repeat transition-transform duration-500 ease-out group-hover/tile:scale-[1.04]"
        style={
          thumbnail
            ? { backgroundImage: `url("${thumbnail}")` }
            : undefined
        }
      />
      <div className="flex flex-col gap-[0.2em] px-[0.55em] py-[0.45em]">
        <p className="line-clamp-2 text-[0.55em] font-medium leading-snug tracking-[0.04em] uppercase">
          {name}
        </p>
        {meta ? (
          <p className="text-[0.5em] tracking-[0.04em] text-current/55">{meta}</p>
        ) : null}
      </div>
    </Link>
  );
}

function TagChip({ to, label, count, thumbnail }) {
  return (
    <Link
      to={to}
      className="group/chip inline-flex max-w-full items-center gap-[0.45em] rounded-full border border-current/12 bg-background/50 py-[0.28em] pr-[0.75em] pl-[0.28em] transition-all duration-300 hover:border-current/30 hover:bg-header-foreground hover:text-header-background"
    >
      <span
        className="size-[1.7em] shrink-0 rounded-full border border-current/10 bg-contain bg-center bg-no-repeat transition-transform duration-300 group-hover/chip:scale-105"
        style={
          thumbnail
            ? {
                backgroundImage: `url("${thumbnail}")`,
                backgroundColor:
                  "color-mix(in srgb, var(--cream-white) 85%, transparent)",
              }
            : {
                backgroundColor:
                  "color-mix(in srgb, var(--cream-white) 85%, transparent)",
              }
        }
      />
      <span className="truncate text-[0.62em] font-medium tracking-[0.06em]">
        {label}
      </span>
      {count > 1 ? (
        <span className="text-[0.55em] text-current/55 group-hover/chip:text-current/70">
          {count}
        </span>
      ) : null}
    </Link>
  );
}

export default function HeaderDropdown({
  id,
  hoveredMenuId,
  pinnedMenuId,
  onPanelEnter,
  onPanelLeave,
}) {
  const [activeItemKey, setActiveItemKey] = useState(null);
  const [panelKey, setPanelKey] = useState(0);
  const menu = menus[id];
  const isOpen = (hoveredMenuId ?? pinnedMenuId) === id;
  const currentItemKey = activeItemKey ?? menu?.items[0]?.id;
  const currentItem = menu?.items.find((item) => item.id === currentItemKey);
  const ActiveIcon = currentItem?.Icon;
  const categoryTags =
    id === "category" && currentItem ? getTagsByCategory(currentItemKey) : null;
  const categoryTagEntries = categoryTags
    ? Object.entries(categoryTags).filter(
        ([tag, productIDs]) => tag !== "category" && productIDs.length > 0,
      )
    : [];
  const categoryPreviews =
    id === "category" && currentItemKey
      ? getCategoryPreviews(currentItemKey, 6)
      : [];
  const discoverPreviews =
    id === "discover"
      ? currentItemKey === "sale"
        ? getDiscountedPreviews(8)
        : getFeaturedPreviews(8)
      : [];

  useEffect(() => {
    if (!isOpen || !menu) return;
    setPanelKey((value) => value + 1);
  }, [currentItemKey, isOpen, menu]);

  if (!menu) return null;

  return (
    <div
      className={twMerge(
        "absolute inset-x-0 top-full z-40 origin-top px-[0.8em] pt-[0.45em]",
        "transition-[opacity,transform,display] transition-discrete duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "starting:translate-y-[-6px] starting:opacity-0 starting:scale-[0.985]",
        isOpen
          ? "translate-y-0 scale-100 opacity-100"
          : "pointer-events-none hidden translate-y-[-6px] scale-[0.985] opacity-0",
      )}
      onMouseEnter={onPanelEnter}
      onMouseLeave={onPanelLeave}
    >
      <div className="mx-auto w-full max-w-[1100px] overflow-hidden rounded-[0.55em] border border-header-foreground/10 bg-header-dropdown-background text-header-dropdown-foreground shadow-[0_28px_60px_-28px_rgba(0,0,0,0.45)]">
        <div className="grid h-[min(62vh,520px)] grid-cols-[minmax(220px,0.85fr)_1.9fr]">
          <div className="flex min-h-0 flex-col border-r border-current/10 bg-[color-mix(in_srgb,var(--header-dropdown-foreground)_4%,transparent)]">
            <ul
              className={`${scrollListClass} flex flex-1 flex-col gap-[0.25em] p-[0.55em] text-[0.78em]`}
            >
              {menu.items.map((item) => {
                const itemKey = item.id;
                const isActive = currentItemKey === itemKey;
                const Icon = item.Icon;

                return (
                  <li key={itemKey}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveItemKey(itemKey)}
                      onFocus={() => setActiveItemKey(itemKey)}
                      onClick={() => setActiveItemKey(itemKey)}
                      className={twMerge(
                        "group/item flex w-full items-center gap-[0.7em] rounded-[0.4em] px-[0.65em] py-[0.55em] text-left uppercase tracking-[0.06em] transition-all duration-300",
                        isActive
                          ? "bg-header-foreground text-header-background shadow-[0_10px_24px_-16px_rgba(0,0,0,0.55)]"
                          : "hover:bg-current/8",
                      )}
                    >
                      <span
                        className={twMerge(
                          "flex size-[2.1em] shrink-0 items-center justify-center overflow-hidden rounded-[0.35em] border transition-colors duration-300",
                          isActive
                            ? "border-header-background/20 bg-header-background/15"
                            : "border-current/10 bg-background/55",
                        )}
                      >
                        {item.icon ? (
                          <img
                            src={item.icon}
                            alt=""
                            className="size-[1.35em] object-contain"
                          />
                        ) : Icon ? (
                          <Icon
                            className="size-[1.05em]"
                            strokeWidth={1.7}
                            aria-hidden="true"
                          />
                        ) : null}
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col gap-[0.15em]">
                        <span className="truncate text-[0.78em] font-medium">
                          {item.label}
                        </span>
                        {item.description ? (
                          <span
                            className={twMerge(
                              "truncate text-[0.55em] normal-case tracking-[0.02em]",
                              isActive
                                ? "text-header-background/65"
                                : "text-current/45",
                            )}
                          >
                            {item.description}
                          </span>
                        ) : null}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            {menu.cta ? (
              <Link
                to={menu.cta.to}
                className="inline-flex items-center gap-[0.45em] border-t border-current/10 px-[1em] py-[0.85em] text-[0.58em] font-medium tracking-[0.1em] uppercase text-current/70 transition-colors duration-300 hover:text-current"
              >
                {menu.cta.name}
                <ArrowUpRight size="1em" className="shrink-0" />
              </Link>
            ) : null}
          </div>

          <div
            key={panelKey}
            className="dropdown-panel flex min-h-0 flex-col"
          >
            <style>{`
              @keyframes dropdownPanelIn {
                from { opacity: 0; transform: translateY(8px); }
                to { opacity: 1; transform: translateY(0); }
              }
              .dropdown-panel {
                animation: dropdownPanelIn 0.35s cubic-bezier(0.22, 1, 0.36, 1) both;
              }
              @media (prefers-reduced-motion: reduce) {
                .dropdown-panel { animation: none !important; }
              }
            `}</style>

            <div className="flex items-center justify-between gap-[1em] border-b border-current/10 px-[1em] py-[0.75em]">
              <div className="flex min-w-0 items-center gap-[0.7em]">
                {currentItem?.icon ? (
                  <img
                    src={currentItem.icon}
                    alt=""
                    className="size-[1.6em] object-contain"
                  />
                ) : ActiveIcon ? (
                  <ActiveIcon
                    className="size-[1.1em] text-current/70"
                    strokeWidth={1.7}
                  />
                ) : null}
                <h2 className="truncate font-garamond text-[1.55em] font-medium tracking-[-0.02em] capitalize">
                  {categoryTags?.category ?? currentItem?.label}
                </h2>
              </div>
              {currentItem ? (
                <Link
                  to={
                    categoryTags
                      ? `/products/${categoryTags.category}`
                      : (currentItem.to ??
                        `${menu.basePath}/${currentItemKey}`)
                  }
                  className="inline-flex shrink-0 items-center gap-[0.35em] rounded-full bg-header-foreground px-[0.85em] py-[0.35em] text-[0.55em] font-medium tracking-[0.1em] uppercase text-header-background transition-transform duration-300 hover:scale-[1.03]"
                >
                  View all
                  <ArrowUpRight className="size-[1em]" />
                </Link>
              ) : null}
            </div>

            <div className={`${scrollListClass} flex-1 p-[0.9em]`}>
              {id === "category" && currentItem ? (
                <div className="flex flex-col gap-[0.9em]">
                  <div className="relative overflow-hidden rounded-[0.45em] border border-current/10">
                    <div
                      className="flex min-h-[120px] items-end bg-cover bg-center p-[0.9em]"
                      style={{
                        backgroundImage: `linear-gradient(180deg, transparent 10%, color-mix(in srgb, var(--charcoal-black) 72%, transparent) 100%), url("${currentItem.backdrop}")`,
                      }}
                    >
                      <div className="flex items-center gap-[0.6em] text-cream-white">
                        <img
                          src={currentItem.icon}
                          alt=""
                          className="size-[2em] rounded-[0.3em] bg-cream-white/15 object-contain p-[0.25em] backdrop-blur-sm"
                        />
                        <div>
                          <p className="text-[0.7em] font-medium tracking-[0.14em] uppercase">
                            {currentItem.label}
                          </p>
                          <p className="text-[0.55em] tracking-[0.04em] text-cream-white/70">
                            {categoryPreviews.length} featured picks
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {categoryPreviews.length > 0 ? (
                    <div className="grid grid-cols-3 gap-[0.55em] sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-3">
                      {categoryPreviews.map((preview) => (
                        <PreviewTile
                          key={preview.id}
                          to={`/products/${currentItemKey}/${preview.id}`}
                          thumbnail={preview.thumbnail}
                          name={preview.name}
                          meta={
                            typeof preview.price === "number"
                              ? `$${preview.price.toFixed(2)}`
                              : "View item"
                          }
                        />
                      ))}
                    </div>
                  ) : null}

                  {categoryTagEntries.length > 0 ? (
                    <div className="flex flex-col gap-[0.55em] pt-[0.2em]">
                      <p className="text-[0.55em] font-medium tracking-[0.14em] uppercase text-current/45">
                        Shop by tag
                      </p>
                      <ul className="flex flex-wrap gap-[0.45em]">
                        {categoryTagEntries.map(([tag, productIDs]) => (
                          <li key={tag}>
                            <TagChip
                              to={`/products/${categoryTags.category}`}
                              label={tag.replaceAll("-", " ")}
                              count={productIDs.length}
                              thumbnail={getProductThumbnail(
                                currentItemKey,
                                productIDs[0],
                              )}
                            />
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <p className="py-[1em] text-center text-[0.7em] text-current/50">
                      No tags found.
                    </p>
                  )}
                </div>
              ) : id === "discover" && currentItem ? (
                <div className="flex flex-col gap-[0.9em]">
                  <p className="max-w-[42ch] text-[0.72em] leading-relaxed text-current/60 normal-case tracking-[0.02em]">
                    {currentItem.description}. Browse curated products with
                    photos so you can jump straight into shopping.
                  </p>
                  <div className="grid grid-cols-4 gap-[0.55em]">
                    {discoverPreviews.map((preview) => (
                      <PreviewTile
                        key={`${preview.categoryId}-${preview.id}`}
                        to={`/products/${preview.categoryId}/${preview.id}`}
                        thumbnail={preview.thumbnail}
                        name={preview.name}
                        meta={
                          typeof preview.discountRate === "number"
                            ? `${Math.round(preview.discountRate * 100)}% off`
                            : typeof preview.price === "number"
                              ? `$${preview.price.toFixed(2)}`
                              : "View item"
                        }
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <p className="flex h-full items-center justify-center text-[0.75em] text-current/50">
                  Nothing to show here yet.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
