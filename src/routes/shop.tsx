import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { zodValidator } from "@tanstack/zod-adapter";
import { StorefrontLayout } from "@/components/layout/storefront-layout";
import { CatalogView } from "@/features/storefront/catalog-view";
export const Route = createFileRoute("/shop")({
  validateSearch: zodValidator(
    z.object({
      category: z.enum(["All", "Clothing", "Accessories"]).optional(),
      edit: z.enum(["new"]).optional(),
    }),
  ),
  head: () => ({
    meta: [
      { title: "Shop the Collection | Orca" },
      {
        name: "description",
        content:
          "Explore Orca’s considered clothing and accessories: relaxed linen, effortless dresses and everyday essentials.",
      },
      { property: "og:title", content: "Shop the Collection | Orca" },
      {
        property: "og:description",
        content: "Considered clothing and accessories. Find your everyday favorites at Orca.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});
function Shop() {
  const { category, edit } = Route.useSearch();
  return (
    <StorefrontLayout>
      <CatalogView
        key={`${category ?? "All"}-${edit ?? ""}`}
        initialCategory={category ?? "All"}
        isNew={edit === "new"}
      />
    </StorefrontLayout>
  );
}
