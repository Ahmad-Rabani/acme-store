import products from "./products.js";

export const tagNames = [
  "men",
  "women",
  "beige",
  "black",
  "blue",
  "brown",
  "coral",
  "forest",
  "gold",
  "gray",
  "green",
  "lime",
  "maroon",
  "mint",
  "multicolor",
  "navy",
  "purple",
  "olive",
  "orange",
  "peach",
  "pink",
  "red",
  "silver",
  "violet",
  "white",
  "yellow",
  "branded",
  "exclusive",
  "anime",
  "figure",
  "plush",
  "beats",
  "bose",
  "brooks",
  "erzetich",
  "jbl",
  "louis-vuitton",
  "marshall",
  "meindl",
  "nike",
  "puma",
  "sony",
  "berry",
  "caramel",
  "cherry",
  "chocolate",
  "coffee",
  "cookies-and-cream",
  "creamy",
  "red-velvet",
  "sprinkles",
  "strawberry",
  "sweet",
  "vanilla",
  "autumn",
  "spring",
  "summer",
  "winter",
  "cakes",
  "cupcakes",
  "desserts-and-baking",
  "doughnuts",
  "drinks",
  "essentials",
  "frozen-treats",
  "baggy",
  "classic",
  "silky",
  "slim",
  "casual",
  "studio",
  "wired",
  "wireless",
  "sets",
  "bangles",
  "bracelets",
  "earrings",
  "necklaces",
  "rings",
  "alliums",
  "aromatics",
  "citrus",
  "cruciferous",
  "curries",
  "gourds",
  "juicing",
  "melons",
  "nightshades",
  "pickling",
  "orchard-fruits",
  "roasting-and-grilling",
  "roots-and-tubers",
  "salad",
  "salads-and-savory",
  "seeds-and-pods",
  "smoothies",
  "snacking",
  "soups-and-stews",
  "stir-fry",
  "stone-fruits",
  "subtropical",
  "tart",
  "temperate",
  "tropical",
  "year-round",
];

export function getTagsByProductID(id) {
  const product = Object.values(products)
    .flat()
    .find((product) => product.id === id);

  return product?.tags;
}

export function getTagsByCategory(category) {
  const tagsByCategory = { category };

  for (const tag of tagNames) {
    tagsByCategory[tag] = [];
  }

  products[category].map((product) =>
    product.tags?.map((tag) =>
      tagNames.includes(tag) ? tagsByCategory[tag].push(product.id) : null,
    ),
  );

  return tagsByCategory;
}
