import { useState } from "react";
import { Heart, Search, ShoppingBag } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { products, filterProducts, formatPrice } from "@/data/catalog";
import { useStorefront } from "./storefront-context";
export function StorefrontPanels() {
  const { panel, setPanel, preview, setPreview, saved, toggleSaved } = useStorefront();
  const [query, setQuery] = useState("");
  const product = products.find((item) => item.id === preview);
  const shown =
    panel === "wishlist"
      ? products.filter((item) => saved.includes(item.id))
      : filterProducts(products, query);
  return (
    <>
      <Sheet
        open={panel !== null}
        onOpenChange={(open) => {
          if (!open) setPanel(null);
        }}
      >
        <SheetContent className="store-panel">
          <SheetTitle className="panel-title">
            {panel === "search"
              ? "Find your next favorite"
              : panel === "wishlist"
                ? "Your wishlist"
                : "Your shopping bag"}
          </SheetTitle>
          <SheetDescription>
            {panel === "search"
              ? "The Orca collection"
              : panel === "wishlist"
                ? `${saved.length} considered ${saved.length === 1 ? "piece" : "pieces"}`
                : "A little room for something lovely."}
          </SheetDescription>
          {panel === "search" && (
            <label className="search-field">
              <Search size={18} />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search clothing, colors, accessories…"
                aria-label="Search products"
              />
            </label>
          )}
          {panel === "bag" ? (
            <div className="panel-empty">
              <ShoppingBag size={40} strokeWidth={1} />
              <h3>Your bag is empty</h3>
              <p>The collection is waiting for you.</p>
              <Button variant="editorial" asChild>
                <Link to="/shop" onClick={() => setPanel(null)}>
                  Explore the collection
                </Link>
              </Button>
              <small>Storefront preview · Checkout is not connected.</small>
            </div>
          ) : (
            <div className="panel-products">
              {shown.map((item) => (
                <div className="panel-product" key={item.id}>
                  <Button
                    variant="ghost"
                    className="panel-image"
                    onClick={() => {
                      setPanel(null);
                      setPreview(item.id);
                    }}
                    aria-label={`View ${item.name}`}
                  >
                    <img src={item.image} alt={item.name} />
                  </Button>
                  <div>
                    <Button
                      variant="link"
                      className="panel-product-name"
                      onClick={() => {
                        setPanel(null);
                        setPreview(item.id);
                      }}
                    >
                      {item.name}
                    </Button>
                    <p>{item.color}</p>
                    <span>{formatPrice(item.price)}</span>
                  </div>
                  {panel === "wishlist" && (
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Unsave ${item.name}`}
                      onClick={() => toggleSaved(item.id)}
                    >
                      <Heart className="fill-foreground" />
                    </Button>
                  )}
                </div>
              ))}
              {shown.length === 0 && (
                <div className="panel-empty">
                  <Heart size={36} strokeWidth={1} />
                  <h3>
                    {panel === "wishlist" ? "A collection of your own" : "No matches just yet"}
                  </h3>
                  <p>
                    {panel === "wishlist"
                      ? "Save the pieces that speak to you."
                      : "Try linen, olive, dress or bag."}
                  </p>
                </div>
              )}
            </div>
          )}
        </SheetContent>
      </Sheet>
      <Dialog
        open={!!product}
        onOpenChange={(open) => {
          if (!open) setPreview(null);
        }}
      >
        <DialogContent className="product-preview">
          {product && (
            <>
              <img src={product.image} alt={product.name} />
              <div className="preview-copy">
                <span className="eyebrow">THE ORCA COLLECTION</span>
                <DialogTitle>{product.name}</DialogTitle>
                <DialogDescription>{product.description}</DialogDescription>
                <p className="preview-price">{formatPrice(product.price)}</p>
                <p className="text-sm text-muted-foreground">Color: {product.color}</p>
                <Button variant="editorialOutline" onClick={() => toggleSaved(product.id)}>
                  <Heart className={saved.includes(product.id) ? "fill-current" : ""} />
                  {saved.includes(product.id) ? "Saved to wishlist" : "Save to wishlist"}
                </Button>
                <small>Collection preview · Online ordering opens later.</small>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
