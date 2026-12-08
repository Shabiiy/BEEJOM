# Beejom — Editorial Farm-Ecosystem Website

A production Next.js (App Router) + TypeScript + Tailwind CSS + GSAP + Lenis website built from the Beejom design mock.

> *"We don't want a website that only tells people what Beejom does. We want a website that makes people want to come to Beejom."*

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 18, TypeScript
- **Styling:** Tailwind CSS v4 with custom Beejom palette & typography tokens
- **Fonts:** `Cormorant Garamond` (display & storytelling) and `DM Sans` (UI, navigation & utility) via `next/font/google`
- **Motion:** GSAP (`ScrollTrigger`) + Lenis smooth scroll + Framer Motion page wipes and micro-interactions
- **Images:** `next/image` with AVIF/WebP optimization and lazy loading

## Routes

- `/` — Home (pinned scroll-expand gate hero, 5-sketch pillars, interactive Our Story film modal, Stays, Experiences, Our Work, Beejom Journey strip, Store + Stories + Marquee, Newsletter & Gate CTA)
- `/stay` — Gram Sanctuary, Shreevanam, 4-step Stay Flow, Practical Info, 6 Experiences, Cross-links, Guest Reviews
- `/our-work` — Alternating project rows for all 6 worlds + Dung Ho!! 5-stage animated cycle
- `/our-work/[project]` — Dynamic project templates (`shreevanam`, `dung-ho`, `bunkar`, `potternama`, `strijan`, `cattle-preservation-centre`)
- `/store` — 5 store doors, 8 product grid with slide-over Cart Drawer + headless commerce adapter (`src/lib/commerce.ts`)
- `/store/category/[category]` — Dynamic category template
- `/store/[slug]` — Product detail template with Origin, Maker, Making, Shipping/Returns & cross-links
- `/stories` — Category-filtered story grid, Featured Story & Marquee
- `/stories/[slug]` — Editorial story template with cross-links
- `/about` — Origin, Land & Animals, People & Craft, Connected initiatives, Team & Vision
- `/visit` — Enquiry selector, interactive Map placeholder + validated `EnquiryForm` (`/api/enquiry`), Visit flow & Follow channels

## Content & CMS Readiness

All copy, stays, experiences, projects, products, stories, reviews and contact placeholders live in typed files under `src/data/`:

- `src/data/site.ts`
- `src/data/stay.ts`
- `src/data/ourWork.ts`
- `src/data/store.ts`
- `src/data/stories.ts`
- `src/data/about.ts`
- `src/data/visit.ts`

You can swap these loaders for Sanity, Contentful, or MDX without modifying UI components. Store checkout is abstracted via `src/lib/commerce.ts` and `/api/checkout` so Shopify Storefront API can be connected cleanly.

## Getting Started

```bash
npm install
npm run dev
```

For production verification:

```bash
npm run build
npm run start
```
