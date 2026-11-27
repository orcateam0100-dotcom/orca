import shirt from "@/assets/orca-shirt.jpg.asset.json";
import dress from "@/assets/orca-dress.jpg.asset.json";
import trousers from "@/assets/orca-trousers.jpg.asset.json";
import bag from "@/assets/orca-bag.jpg.asset.json";

export interface Product {
  id: string;
  name: string;
  category: "Clothing" | "Accessories";
  image: string;
  price: number;
  color: string;
  swatches: string[];
  description: string;
  badge?: string;
}

// Demonstration assortment. No claims of live inventory or sales.
export const products: Product[] = [
  {
    id: "linen-shirt",
    name: "The Relaxed Linen Shirt",
    category: "Clothing",
    image: shirt.url,
    price: 89,
    color: "Natural",
    swatches: ["natural", "ink", "olive"],
    badge: "NEW",
    description:
      "An easy silhouette with a softly structured collar and relaxed sleeves. A considered foundation for an everyday wardrobe.",
  },
  {
    id: "column-dress",
    name: "The Everyday Midi Dress",
    category: "Clothing",
    image: dress.url,
    price: 129,
    color: "Black",
    swatches: ["ink", "natural"],
    description:
      "A clean neckline, fluid shape and beautifully understated finish. Made for dressing up, dressing down and everything in between.",
  },
  {
    id: "tailored-trousers",
    name: "The Wide-Leg Trouser",
    category: "Clothing",
    image: trousers.url,
    price: 109,
    color: "Olive",
    swatches: ["olive", "ink", "natural"],
    badge: "THE EDIT",
    description:
      "Relaxed tailoring with a high waist and generous wide leg. A quietly distinctive piece with endless styling possibilities.",
  },
  {
    id: "woven-bag",
    name: "The Woven Shoulder Bag",
    category: "Accessories",
    image: bag.url,
    price: 149,
    color: "Chocolate",
    swatches: ["chocolate", "ink"],
    description:
      "A sculptural everyday companion with a woven finish and curved handle. The finishing touch to a thoughtful wardrobe.",
  },
];

export function filterProducts(items: Product[], query = "", category = "All", sort = "featured") {
  const result = items.filter(
    (item) =>
      (category === "All" || item.category === category) &&
      `${item.name} ${item.color} ${item.category}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  if (sort === "price-asc") result.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") result.sort((a, b) => b.price - a.price);
  return result;
}
export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}
