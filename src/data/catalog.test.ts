import { describe, expect, it } from "vitest";
import { filterProducts, products } from "./catalog";

describe("Catalog interactions", () => {
  it("matches a search against actual product names", () => {
    expect(filterProducts(products, "linen").map((item) => item.id)).toEqual(["linen-shirt"]);
  });
  it("filters by category", () => {
    expect(filterProducts(products, "", "Accessories").map((item) => item.id)).toEqual([
      "woven-bag",
    ]);
  });
  it("orders prices from low to high", () => {
    expect(filterProducts(products, "", "All", "price-asc").map((item) => item.price)).toEqual([
      89, 109, 129, 149,
    ]);
  });
  it("orders prices from high to low", () => {
    expect(filterProducts(products, "", "All", "price-desc").map((item) => item.price)).toEqual([
      149, 129, 109, 89,
    ]);
  });
  it("shows no results for a nonmatching search", () => {
    expect(filterProducts(products, "not-in-the-assortment")).toEqual([]);
  });
});
