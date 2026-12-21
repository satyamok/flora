# Flora Jewels – Website

Website for **Flora Jewels**, Indore's biggest artificial jewellery store (121 Bank Colony, Narendra Tiwari Marg, Indore).
Built with Next.js (App Router). Content and photos come from the [@flora_jewels_indore](https://www.instagram.com/flora_jewels_indore/) Instagram page.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

## Before going live

Set your real domain so the WhatsApp link preview, canonical URLs, sitemap, robots.txt and JSON-LD use it (on Vercel the production domain is detected automatically):

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

## Edit content

All business details (phone/WhatsApp, address, Instagram, photos, collections, FAQs) live in `lib/site.ts`.
Photos are in `public/images/`.

## SEO included

- Title, description, keywords, canonical URL, Open Graph and Twitter cards (`app/layout.tsx`)
- Link preview card for WhatsApp, Facebook, X, etc. (`app/opengraph-image.jpg`, 1200×630, ~150 KB, so WhatsApp shows the big preview)
- `JewelryStore` + `FAQPage` structured data (JSON-LD) in `app/page.tsx`
- `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`
- Statically prerendered page, optimized images via `next/image` with descriptive file names and alt text
