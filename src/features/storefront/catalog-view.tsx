import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { products, filterProducts } from "@/data/catalog";
import { ProductCard } from "./product-card";
import { Button } from "@/components/ui/button";
export function CatalogView({
  initialCategory = "All",
  isNew = false,
}: {
  initialCategory?: string;
  isNew?: boolean;
}) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("featured");
  const shown = filterProducts(products, query, category, sort);
  return (
    <section className="store-section catalog-section">
      <div className="catalog-intro">
        <span className="eyebrow">THE ORCA COLLECTION</span>
        <h1>{isNew ? "New arrivals" : "Good pieces. Everyday."}</h1>
        <p>Considered shapes, beautiful textures, and a little room to be you.</p>
        <small>
          Preview collection · Display prices in USD · Online ordering is not yet available.
        </small>
      </div>
      <div className="catalog-toolbar">
        <div className="category-tabs">
          {["All", "Clothing", "Accessories"].map((value) => (
            <Button
              key={value}
              variant="ghost"
              onClick={() => setCategory(value)}
              className={category === value ? "category-tab selected" : "category-tab"}
              aria-pressed={category === value}
            >
              {value === "All" ? "All pieces" : value}
            </Button>
          ))}
        </div>
        <label className="catalog-search">
          <Search size={16} />
          <input
            aria-label="Search collection"
            placeholder="Search the collection"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <label className="sort-control">
          <SlidersHorizontal size={15} />
          <span className="sr-only">Sort products</span>
          <select
            aria-label="Sort products"
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: low to high</option>
            <option value="price-desc">Price: high to low</option>
          </select>
        </label>
      </div>
      <p className="result-count">
        {shown.length} {shown.length === 1 ? "piece" : "pieces"}
      </p>
      <div className="product-grid">
        {shown.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      {shown.length === 0 && (
        <div className="catalog-empty">
          <h2>No pieces found.</h2>
          <p>Try a different search or explore the full collection.</p>
          <Button
            variant="editorialOutline"
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
          >
            Clear filters
          </Button>
        </div>
      )}
    </section>
  );
}
