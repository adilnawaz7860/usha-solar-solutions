# Usha Solar Solutions

A frontend-only marketing website for **Usha Solar Solutions**, a solar panels and equipment vendor in India. Designed to generate enquiries from both end customers (homes, shops, farms) and local retailers / dealers.

All enquiries are sent directly to WhatsApp — **no backend, database, or API routes**. The site builds as a static export.

## Contact channels

- **Phone / WhatsApp:** `+91 9807821688` (`https://wa.me/919807821688`)
- **Instagram:** `https://www.instagram.com/usha_solar_solutions`

## Tech stack

| Area | Choice |
| --- | --- |
| Framework | Next.js 16 (App Router, static export via `output: "export"`) |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS v4 with semantic light/dark tokens |
| UI primitives | Radix Dialog + shadcn-style `Button` / `Dialog`, `class-variance-authority` |
| Icons | `lucide-react` (Instagram & WhatsApp brand marks are inline SVGs, since Lucide no longer ships brand icons) |
| Animation | `motion` (`motion/react`) + small CSS animations, reduced-motion aware |
| Forms | React Hook Form + Zod |

Fonts: **Bricolage Grotesque** (headings) and **Figtree** (body), loaded via `next/font/google`.

## Getting started

Requires Node.js 20.9+ and npm.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and generate the static site into `out/` |
| `npm run lint` | Run ESLint |
| `npm start` | Not used for production here — the project is a static export; serve `out/` with any static host |

To preview the exported build locally, serve the `out/` directory with any static file server (for example `npx serve out`).

## Pages

- **`/` — Home:** interactive draggable-sun hero house SVG (sky, shadows, panel glow, illustrative output meter and keyboard-accessible slider respond to sun position), customer/retailer paths, services, animated energy-flow diagram, savings estimator, product categories, brand slots, FAQ, and contact CTA.
- **`/products` — Products:** category filter + search across panels, inverters, batteries, mounting structures, cables/BOS accessories, and solar lights. Each item has an **Enquire Now** popup form and a **Direct WhatsApp** link.
- **`/dealers` — For Local Retailers:** bulk supply benefits and a dealer enquiry form (shop name, city, products, quantity) that opens WhatsApp with a prefilled message.
- **`/contact` — Contact:** call, WhatsApp, Instagram, address placeholder, and a general enquiry form.

## How enquiries work

Every form uses React Hook Form + Zod validation and builds a URL-encoded `wa.me/919807821688?text=...` link via `whatsappLink()` in `data/config.ts`. Submitting opens WhatsApp in a new tab with the details prefilled. The shared popup enquiry form lives in `components/EnquiryModal.tsx`.

## Project structure

```text
app/
  layout.tsx          Fonts, metadata, Open Graph, LocalBusiness JSON-LD, theme init script
  globals.css         Theme tokens (light + .dark), brand colors, animations
  page.tsx            Home
  products/page.tsx   Catalog with category filter, search and enquiry modal
  dealers/page.tsx    Bulk dealer enquiry
  contact/page.tsx    Contact channels and enquiry form
components/
  HeroSunWidget.tsx   Interactive draggable-sun SVG house + keyboard slider
  EnergyFlow.tsx      Sun -> panels -> inverter -> home/battery flow
  SavingsCalculator.tsx  Bill-based indicative estimator
  EnquiryModal.tsx    Shared popup enquiry form -> WhatsApp
  Navbar.tsx, Footer.tsx, StickyContactBar.tsx, ThemeToggle.tsx
  Icon.tsx, SocialIcons.tsx
  ui/                 Button and Dialog primitives
data/
  config.ts           Contact info, estimator assumptions, whatsappLink()
  products.ts         Typed product catalog (placeholders)
  services.ts         Typed services and brand slots (placeholders)
  icons.ts, types.ts  Central Lucide icon map and shared types
PLACEHOLDERS.md       Checklist of content that must be replaced before publishing
```

## Theming

Light and dark modes use semantic CSS variables in `app/globals.css` (`--bg`, `--surface`, `--subtle`, `--fg`, `--muted`, `--line`) alongside fixed brand accents (navy `#0F2A4A`, sun amber `#F5A300`, leaf green `#1F7A4D`). `components/ThemeToggle.tsx` in the navbar switches themes, persists the choice in `localStorage`, and falls back to the system preference. An inline script in `app/layout.tsx` applies the saved theme before paint to prevent flashing.

## Savings estimator

`components/SavingsCalculator.tsx` takes a monthly electricity bill and estimates system size and savings. **All assumptions live in one file: `data/config.ts` (`ESTIMATOR_CONFIG`)**. Results are explicitly labelled as estimates, and the assumptions are shown to the visitor. They are placeholders, not quotations or scheme promises.

## Important: placeholders before publishing

The Hindi source image was not readable in this environment, so **no Hindi text was guessed or translated**. Image-derived copy, product specifications, estimator figures, and the business address are clearly marked `[PLACEHOLDER]`. The brand strip is pre-filled with well-known Indian solar brands as a starting point — confirm which ones you actually stock before publishing. No prices, warranties, subsidy amounts, reviews, authorisation claims, or business history have been invented.

See **[PLACEHOLDERS.md](PLACEHOLDERS.md)** for the full checklist. At minimum, before going live:

1. Replace services/offers copy in `data/services.ts` and FAQ answers in `app/page.tsx` with your verified English translation of the source image.
2. Replace product names and specifications in `data/products.ts`.
3. Review the pre-filled Indian brand list in `data/services.ts` (`BRAND_SLOTS`) and keep only the brands you actually stock (no authorisation claims are made).
4. Set your real address/service area and live domain in `data/config.ts` (`CONTACT_INFO`), which also feeds Open Graph metadata and `LocalBusiness` structured data.
5. Review the estimator assumptions in `data/config.ts` (`ESTIMATOR_CONFIG`).

## Deployment

Deploy the generated `out/` directory to any static host (Vercel static, Netlify, Cloudflare Pages, GitHub Pages, or a plain web server). No server-side runtime or environment variables are required.
