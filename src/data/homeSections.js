import products from "./products.js";

function withCategory(category, list) {
  return list.map((product) => ({
    ...product,
    category,
    thumbnail: product.images?.[0]?.files?.[0]?.thumbnail ?? null,
  }));
}

export function getPopularProducts(limit = 10) {
  const picks = [
    ["shirts", "slim-fit-t-shirt"],
    ["toys", "ghost-costume-character-figure"],
    ["headphones", "marshall-on-ear"],
    ["fruits", "apple"],
    ["jewelry", "gold-link-bracelet"],
    ["sneakers", "colorblock-retro-sneaker"],
    ["vegetables", "tomato"],
    ["dairy", "butter"],
    ["tools", "adjustable-wrench"],
    ["keychains", "gintoki-sakata-keychain"],
    ["shirts", "baggy-t-shirt"],
    ["headphones", "sony-over-ear"],
  ];

  return picks
    .map(([category, id]) => {
      const product = products[category]?.find((item) => item.id === id);
      if (!product) return null;
      return {
        ...product,
        category,
        thumbnail: product.images?.[0]?.files?.[0]?.thumbnail ?? null,
      };
    })
    .filter(Boolean)
    .slice(0, limit);
}

export function getDiscountedProducts(limit = 10) {
  return Object.entries(products)
    .flatMap(([category, list]) =>
      withCategory(category, list).filter(
        (product) =>
          typeof product.discountRate === "number" &&
          product.discountRate > 0 &&
          typeof product.price === "number",
      ),
    )
    .sort((a, b) => b.discountRate - a.discountRate)
    .slice(0, limit);
}

export function getCategoryProducts(category, limit = 8) {
  return withCategory(category, products[category] ?? []).slice(0, limit);
}
