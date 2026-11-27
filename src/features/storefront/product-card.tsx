import { Heart, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice, type Product } from "@/data/catalog";
import { useStorefront } from "./storefront-context";
export function ProductCard({ product }: { product: Product }) {
  const { saved, toggleSaved, setPreview } = useStorefront();
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <Button
          variant="ghost"
          className="product-image-button"
          onClick={() => setPreview(product.id)}
          aria-label={`View ${product.name}`}
        >
          <img
            src={product.image}
            alt={`${product.name} in ${product.color}`}
            loading="lazy"
            width={1086}
            height={1448}
          />
        </Button>
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <Button
          variant="ghost"
          size="icon"
          className="save-product"
          title="Save to wishlist"
          aria-label={`${saved.includes(product.id) ? "Unsave" : "Save"} ${product.name}`}
          aria-pressed={saved.includes(product.id)}
          onClick={() => toggleSaved(product.id)}
        >
          <Heart className={saved.includes(product.id) ? "fill-foreground" : ""} />
        </Button>
        <Button
          variant="editorialLight"
          className="quick-view"
          onClick={() => setPreview(product.id)}
        >
          Quick view <ArrowUpRight />
        </Button>
      </div>
      <div className="product-title-row">
        <Button variant="link" className="product-name" onClick={() => setPreview(product.id)}>
          {product.name}
        </Button>
        <span>{formatPrice(product.price)}</span>
      </div>
      <div className="product-color-row">
        <span>{product.color}</span>
        <div className="swatches">
          {product.swatches.map((color) => (
            <span key={color} className={`swatch swatch-${color}`} title={color} />
          ))}
        </div>
      </div>
    </article>
  );
}
