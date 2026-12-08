# Assets & Content Needed from the Beejom Team

All placeholder fields are clearly marked in `src/data/` and highlighted with soft mustard tags (`#EBC66A`) in the UI. No facts, prices, reviews, or contact details have been fabricated.

## 1. Brand & Visual Assets

> **Note:** Real high-resolution Beejom photographs from the client's Google Drive folders (`Beejom Media`, `Beejom photos`, and `Requested drone shots` — including `POTTERY`, `PRODUCT PHOTO FOR AI`, `HANDLOOM`, `DUNG HO`, `F&B`, `VEGGIES`, `Venue`, `Rides`, `STRIJAN`, and an aerial drone loop `public/videos/beejom-drone-loop.mp4`) are now wired across Home, Stays, Experiences, Shreevanam, Dung Ho!!, Bunkar, Potternama, Strijan, Cattle Preservation Centre, Store, Stories, About Us, and Visit. The remaining placeholder items below still await final assets from the team.

- **Logo:** The official Beejom hand-drawn seed emblem and wordmark have been integrated across the header navigation (`dark` & `light` variants), mobile drawer, footer, and site favicon (`src/app/icon.png`). Supply original `.svg` / high-res vector master files anytime if printable resolution is preferred.
- **Vector Sketches (SVG):** Original client hand-drawn SVGs for the 5 pillars (`cow`, `plant`, `farmhouse`, `basket`, `loom`) — currently rendered as clean stroke-animated SVGs.
- **Remaining Photography (`public/images/`):**
  - **Store SKUs (Remaining):** Dedicated bottled raw honey jar photo (currently using farm maize harvest photo on `bee-raw-forest-honey`), plus product shots for upcoming *Furniture and Home*.
  - **About Us Team Portraits:** 4 portraits + names + roles for *The faces of the farm*.
- **Full Story Film (Optional):** A short muted drone loop (`public/videos/beejom-drone-loop.mp4`) is wired into `StoryVideoModal`; swap in a narrated brand cut if desired.

## 2. Copy, Pricing & Contact Placeholders

- **Stay (`src/data/stay.ts`):**
  - Practical Information (`[YOUR DETAILS]`): Location & arrival, What to expect, Facilities, Policies/rates/booking.
  - Experience durations and booking notes (`[ENQUIRE]`).
  - Real guest reviews (`[Review text]`, `[Name]`, `[Google / Airbnb / Booking · rating]`, optional external review URLs).
- **Our Work (`src/data/ourWork.ts`):**
  - Dung Ho!! product catalogue specifics, Strijan outcomes, and Cattle Preservation Centre indigenous breed list.
- **Store (`src/data/store.ts`):**
  - Real product names (`[Product name]`), INR/USD pricing (`[PRICE]`), origin/maker/making notes, and `[POLICY]` copy for Shipping and Returns.
  - Shopify Storefront API credentials when ready to wire `src/lib/commerce.ts`.
- **Stories (`src/data/stories.ts`):**
  - Real story titles (`[Story title]`), summaries, full article text, and photography across all 12 categories.
- **About Us (`src/data/about.ts`):**
  - Factual origin story (`[Origin and beginning, factual, from the team]`) and Vision (`[Vision for the future]`).
  - Team names, roles, and portraits (`[Portrait · Name · Role]`).
- **Visit & Contact (`src/data/site.ts`, `src/components/VisitClient.tsx`):**
  - Real `[WHATSAPP]`, `[PHONE]`, `[EMAIL]`, Google Maps embed / `[MAP PIN · DIRECTIONS]`, and social URLs (`Instagram`, `Facebook`, `YouTube`, `WhatsApp`).
  - Production form webhook/email provider for `/api/enquiry` and `/api/newsletter`.
