import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { StorefrontLayout } from "@/components/layout/storefront-layout";
import { Button } from "@/components/ui/button";
import hero from "@/assets/orca-hero.jpg.asset.json";
export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Our Story | Orca" },
      {
        name: "description",
        content:
          "Meet Orca: an independent fashion perspective built around understated shapes, natural tones and considered everyday dressing.",
      },
      { property: "og:title", content: "Our Story | Orca" },
      {
        property: "og:description",
        content: "Less noise. More you. Discover the perspective behind Orca.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});
function About() {
  return (
    <StorefrontLayout>
      <section className="about-intro">
        <span className="eyebrow">INDEPENDENT BY NATURE</span>
        <h1>orca</h1>
        <h2>
          A little less noise.
          <br />
          <em>A little more you.</em>
        </h2>
        <p>
          Orca is a fresh perspective on the everyday wardrobe. An appreciation for simple shapes,
          natural tones, and the small details that make a piece feel personal.
        </p>
      </section>
      <img
        className="about-photo"
        src={hero.url}
        alt="Orca’s relaxed linen styling in natural light"
      />
      <section className="quiet-statement">
        <span className="eyebrow">OUR POINT OF VIEW</span>
        <h2>
          Style that feels
          <br />
          <em>like yourself.</em>
        </h2>
        <p>
          We are creating a space for considered dressing. Not more things, but the right things —
          pieces you reach for because they feel like you.
        </p>
        <Button variant="editorialOutline" size="editorial" asChild>
          <Link to="/shop">
            Discover the collection <ArrowUpRight />
          </Link>
        </Button>
      </section>
    </StorefrontLayout>
  );
}
