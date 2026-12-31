# Usha Solar Solutions — Frontend-only Website

Static-export Next.js (App Router) + TypeScript + Tailwind CSS + shadcn-style UI primitives + lucide-react + Motion + React Hook Form + Zod.

## Run locally

```bash
npm install
npm run dev
```

## Production static export

```bash
npm run build
```

Output is written to `out/` — deploy that folder to any static host.

## Contact

- Phone / WhatsApp: `+91 9807821688` (`wa.me/919807821688`)
- Instagram: `https://www.instagram.com/usha_solar_solutions`

No backend, database, API routes, analytics, or cookies. All forms open WhatsApp with a URL-encoded prefilled message.

## Where to edit content

| File | What to edit |
| --- | --- |
| `data/config.ts` | Contact details, service area, site URL, **all estimator assumptions** |
| `data/products.ts` | Typed product catalog (category, specs, descriptions) |
| `data/services.ts` | English services copy and brand slots |
| `data/types.ts` | TypeScript types for products and services |
| `app/page.tsx` | Home copy and FAQ answers |

## Placeholders you must fill before publishing

See `PLACEHOLDERS.md` for the full checklist.
