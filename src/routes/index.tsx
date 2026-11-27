import { createFileRoute } from "@tanstack/react-router";
import { StorefrontLayout } from "@/components/layout/storefront-layout";
import { Homepage } from "@/features/storefront/homepage";
import hero from "@/assets/orca-hero.jpg.asset.json";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Orca | Considered Clothing, Everyday" },
      {
        name: "description",
        content:
          "Discover Orca: considered clothing, beautiful textures and effortless everyday essentials. Explore the new collection.",
      },
      { property: "og:title", content: "Orca | Considered Clothing, Everyday" },
      {
        property: "og:description",
        content: "Easy silhouettes. Beautiful textures. Discover the Orca everyday edit.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(hero.url.startsWith("https://")
        ? [
            { property: "og:image", content: hero.url },
            { name: "twitter:image", content: hero.url },
          ]
        : []),
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <StorefrontLayout>
      <Homepage />
    </StorefrontLayout>
  );
}
