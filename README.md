# Casula Central Fresh Fruit & Veg — Website v2

A **premium, multi-page** marketing site for a family greengrocer in Casula,
South-West Sydney. Built with **Next.js 15**, **TypeScript**, **Tailwind CSS**
and **Framer Motion**, exported as a **fully static site** for GitHub Pages,
Netlify, Vercel, or Cloudflare Pages.

> Not e-commerce. No cart, checkout, or accounts. The goal is **trust + foot
> traffic** — primary actions are Get Directions, Call, and View Hours.

## Stack
- Next.js 15 (App Router) + React 19
- TypeScript (strict) · Tailwind CSS 3
- Framer Motion (elegant, reduced-motion-aware) · lucide-react icons
- Static export (`output: "export"`)

## Pages
Home · About · Products · Weekly Specials · Gallery · Reviews · Visit Us · Contact (+ 404)

## Commands
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export → ./out
npm run preview    # serve ./out locally
npm run lint
```

## Design system
- **Palette:** deep forest green, warm cream "market paper", honey accent, and
  produce colour-coding (tomato / citrus / berry / blue / grape).
- **Type:** Bricolage Grotesque (display) + Inter (body).
- **Motion:** scroll reveals, subtle hero float, animated product filter, page
  fade — all disabled under `prefers-reduced-motion`.

## Before going live
1. **Photos** — replace placeholders in `public/images/` (same filenames). The
   hero uses `hero-produce.jpg` (portrait). Real photography is what makes this
   design sing.
2. **Web3Forms key** — set `WEB3FORMS_ACCESS_KEY` in
   `components/sections/ContactForm.tsx`.
3. **NAP** — confirm Name/Address/Phone in `lib/site.ts`; keep identical to the
   Google Business Profile.
4. **Security headers** — already provided: `netlify.toml`, `vercel.json`, and
   `public/_headers` (Cloudflare/Netlify). Use the one for your host.

## Structure
```
app/                 layout, template (page transition), 8 routes, sitemap, robots, 404
components/ui/       Container, SectionHeading, Reveal, Badge
components/layout/   Header, Navbar (active state), Footer, BrandMark, OpenNowPill
components/home/     Hero + preview sections
components/sections/ ProductExplorer, SpecialsBoard, GalleryGrid, ReviewsGrid,
                     StoreInfo, HoursTable, MapEmbed, ContactForm, FAQ, ProduceSearch
components/motion/   Floaty (hero float)
lib/                 site (NAP), hours, stock (search), content (catalogue), utils (cn)
data/specials.json   owner-editable weekly specials
```

Built by THE ECHOZ LAB.
