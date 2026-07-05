# Veluno — Skincare & Beauty E-commerce Homepage

Built from the approved blueprint using Next.js 15 (App Router), TypeScript, Tailwind CSS,
Framer Motion, and Lucide React icons.

## Setup

```bash
npm install
npm run dev
```

Open http://localhost:3000 — requires internet access to load placeholder images
(hosted on Unsplash via next/image remote patterns configured in `next.config.mjs`).

## Structure

- `app/` — Next.js App Router entry (`layout.tsx`, `page.tsx`, `globals.css`)
- `components/layout/` — Header, Footer
- `components/home/` — one component per homepage section, in blueprint order
- `components/ui/` — shared primitives (Button, SectionHeader, ProductCard, PillTag,
  CarouselArrows, FilterTabs)
- `data/homepage.ts` — all placeholder copy + image URLs in one place; replace with
  real content or a CMS/API call without touching component code

## Notes / Next Steps

- Swap Unsplash placeholder URLs in `data/homepage.ts` for real product photography.
- Header search input and cart/wishlist icons are wired for styling only — connect to
  real state/routes when backend is ready.
- Hero and Hot New Launches carousels currently cycle a single slide each — add more
  entries to `heroSlides` / extend `hotNewLaunch` into an array to enable real rotation.
- Built and reviewed against the uploaded blueprint screenshot section by section;
  since this sandbox has no network access, `npm install` / visual dev-server checks
  should be run on your machine to do a final pixel-level pass.
