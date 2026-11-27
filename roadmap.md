# Fashion storefront roadmap

## Implementation plan

Use the existing TanStack Start / React / TypeScript application, Tailwind v4 and shadcn controls. Preserve the brief's frontend-only boundary. The user skipped Shopify setup: proceed with a standalone frontend demonstration, without connected checkout or live store changes.

- [x] Stage 1 — Inspect the project and reference; establish semantic design tokens, typography and storefront button variants.
- [x] Stage 2 foundation — Editorial homepage, announcement, sticky navigation, categories, new arrivals, campaign, newsletter preview and footer. Shared collection, story and contact pages are usable. Real testimonials, social content, promotional policies and best-seller claims await supplied content.
- [x] Current-stage verification — Six passing tests; browser-tested search, category filters, price sorting, product previews, persistent wishlist and form feedback. Checked 390px, 768px, 1440px and 1600px layouts without horizontal overflow or runtime errors.

## Later stages (intentionally separate, as requested)

- Stage 3 — Expand the initial four-piece demonstration catalog into domain types and repository interfaces; add full product routes, gallery, sizes, colors, stock and valid variants. Initial name/color search, category filtering and price sorting already work.
- Stage 4 — Variant-aware cart and validated checkout demonstration; no real payment simulation. Current bag intentionally remains an empty preview.
- Stage 5 — Authentication demonstrations, account, dedicated wishlist route and remaining public policy pages. Wishlist saving is already available through the shared drawer.
- Stage 6 — Separate demonstration admin screens for products, variants, orders, customers and content.
- Stage 7 — Responsive verification of subsequent screens.
- Stage 8 — Rule tests and final refinement of the full frontend.

## Proposed structure

```text
src/routes/                 Typed storefront, customer and admin routes
src/components/ui/          Existing accessible design primitives
src/components/layout/      Shared storefront and admin shells
src/features/               Product, cart, checkout, account and admin UI
src/types/                  Shared domain contracts
src/data/                   Clearly identified demonstration fixtures
src/services/repositories/  Replaceable typed data access
src/stores/                 Browser-only cart and wishlist state
src/styles.css              Semantic visual tokens and shared styles
```

## Dependencies

Installed: React, TypeScript, Tailwind, shadcn/Radix, Lucide, TanStack Query, React Hook Form, Zod and Recharts. Add Zustand when implementing cart state; add Motion only if a specific interaction warrants it. Do not add Next.js or replace the platform router.

## Verification by stage

Run relevant tests and inspect automatic build diagnostics. Verify completed interactions in the running browser, including 390px, 768px and desktop layouts. Do not describe demonstration screens as production-secure or connected payments.

## Pending content

The user supplied the brand name Orca. Do not invent business policies, customer testimonials or live sales claims as verified facts.
