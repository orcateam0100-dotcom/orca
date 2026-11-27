import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { StorefrontLayout } from "@/components/layout/storefront-layout";
import { Button } from "@/components/ui/button";
import hero from "@/assets/orca-hero.jpg.asset.json";
export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "The Everyday Edit | Orca Collections" },
      {
        name: "description",
        content:
          "Discover the Orca everyday edit, an understated collection of relaxed shapes and natural tones.",
      },
      { property: "og:title", content: "The Everyday Edit | Orca Collections" },
      {
        property: "og:description",
        content:
          "Relaxed shapes, natural tones and considered details. Discover the everyday edit.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Collections,
});
function Collections() {
  return (
    <StorefrontLayout>
      <section className="editorial-hero collection-hero">
        <img className="hero-photo" src={hero.url} alt="The Orca everyday edit in natural linen" />
        <div className="hero-copy">
          <span className="eyebrow">ORCA COLLECTION NO. 01</span>
          <h1>
            The everyday
            <br />
            <em>edit.</em>
          </h1>
          <p>
            A wardrobe of quiet confidence.
            <br />
            Made for your kind of everyday.
          </p>
          <Button variant="editorial" size="editorial" asChild>
            <Link to="/shop">
              Explore the edit <ArrowUpRight />
            </Link>
          </Button>
        </div>
      </section>
      <section className="quiet-statement">
        <span className="eyebrow">A MORE CONSIDERED WARDROBE</span>
        <h2>
          Easy by design.
          <br />
          <em>Distinctly you.</em>
        </h2>
        <p>Four essential shapes. An endless possibility of outfits.</p>
      </section>
    </StorefrontLayout>
  );
}
