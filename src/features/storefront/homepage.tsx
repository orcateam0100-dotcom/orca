import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Leaf, Sparkles, Shirt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "./product-card";
import { products } from "@/data/catalog";
import hero from "@/assets/orca-hero.jpg.asset.json";
import shirt from "@/assets/orca-shirt.jpg.asset.json";
import bag from "@/assets/orca-bag.jpg.asset.json";
import dress from "@/assets/orca-dress.jpg.asset.json";

export function Homepage() {
  return (
    <>
      <section className="editorial-hero">
        <img
          className="hero-photo"
          src={hero.url}
          alt="Orca linen shirt styled in a sunlit Mediterranean courtyard"
          fetchPriority="high"
          width={1672}
          height={940}
        />
        <div className="hero-copy">
          <span className="eyebrow">ORCA — THE NEW SEASON</span>
          <h1>
            The everyday
            <br />
            <em>edit.</em>
          </h1>
          <p>
            Easy silhouettes. Beautiful textures.
            <br />
            Pieces to make your own.
          </p>
          <Button variant="editorial" size="editorial" asChild>
            <Link to="/shop">
              Explore the collection <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div className="hero-caption">
          <span>A NEW PERSPECTIVE ON EVERYDAY</span>
          <span>THE ORCA EDIT — NO. 01</span>
        </div>
      </section>
      <div className="brand-values">
        <span>
          <Shirt size={18} strokeWidth={1.3} /> Considered design
        </span>
        <span>
          <Leaf size={18} strokeWidth={1.3} /> Inspired by nature
        </span>
        <span>
          <Sparkles size={18} strokeWidth={1.3} /> Everyday, elevated
        </span>
      </div>
      <section className="store-section arrivals-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FRESH PERSPECTIVES</span>
            <h2>New & noteworthy</h2>
          </div>
          <Button variant="link" asChild>
            <Link to="/shop" search={{ category: "All", edit: "new" }}>
              Discover all new arrivals <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      <section className="store-section categories-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">BUILD YOUR EVERYDAY</span>
            <h2>Find your kind of style.</h2>
          </div>
          <p>Good pieces. Endless possibilities.</p>
        </div>
        <div className="category-grid">
          <Link to="/shop" search={{ category: "Clothing" }} className="category-image">
            <img src={shirt.url} alt="Relaxed linen clothing" loading="lazy" />
            <div>
              <h3>Clothing</h3>
              <span>
                Effortless from the start <ArrowUpRight />
              </span>
            </div>
          </Link>
          <Link to="/shop" search={{ category: "Accessories" }} className="category-image">
            <img src={bag.url} alt="Sculptural woven accessories" loading="lazy" />
            <div>
              <h3>Accessories</h3>
              <span>
                The finishing touches <ArrowUpRight />
              </span>
            </div>
          </Link>
          <Link to="/collections" className="category-image">
            <img src={dress.url} alt="The Orca everyday collection" loading="lazy" />
            <div>
              <h3>The everyday edit</h3>
              <span>
                Meet your new essentials <ArrowUpRight />
              </span>
            </div>
          </Link>
        </div>
      </section>
      <section className="editorial-story">
        <img
          src={hero.url}
          alt="Natural linen, soft sunlight and considered styling"
          loading="lazy"
        />
        <div className="story-copy">
          <span className="eyebrow">THE ORCA WAY</span>
          <h2>
            Less noise.
            <br />
            <em>More you.</em>
          </h2>
          <p>
            We believe a great wardrobe starts with pieces that feel right. Natural tones,
            thoughtful details, and silhouettes that move with you — not against you.
          </p>
          <Button variant="editorialOutline" size="editorial" asChild>
            <Link to="/about">
              Our story <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="quiet-statement">
        <span className="eyebrow">INDEPENDENT BY NATURE</span>
        <h2>
          Not just what you wear.
          <br />
          <em>How you feel in it.</em>
        </h2>
        <p>Welcome to a more considered everyday.</p>
        <Link to="/shop" className="text-link">
          Find your favorites <ArrowRight size={16} />
        </Link>
      </section>
    </>
  );
}
