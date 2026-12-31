# Placeholders to fill before publishing

I could not read the attached Hindi image (`image.png` is not in this workspace, and image input is unavailable), so **no Hindi text was guessed or translated**. Everything below is clearly marked as a placeholder in the site and must be reviewed against your actual image and business details.

## 1. Source image translation (main copy)
- [ ] Services / offers / facilities shown in the Hindi image → `data/services.ts` (`SERVICES`)
- [ ] Confirm whether you really offer each listed item (installation, service, panel cleaning, consultation, scheme guidance, etc.)
- [ ] Translate and replace the English placeholder descriptions with your exact offers
- [ ] Replace the FAQ answers in `app/page.tsx` where marked

## 2. Business details
- [ ] Address / shop location and service area → `CONTACT_INFO.locationPlaceholder` in `data/config.ts`
- [ ] Live website domain (currently `https://example.com` for Open Graph metadata) → `CONTACT_INFO.siteUrlPlaceholder` in `data/config.ts`
- [ ] Confirm phone `+91 9807821688` and Instagram `https://www.instagram.com/usha_solar_solutions` (already set)

## 3. Products
- [ ] Exact models, capacity/wattage ranges, cell types, cable sizes, battery Ah/kWh ranges, structure materials → `data/products.ts`
- [ ] Remove `[PLACEHOLDER: ...]` text from product names and specification lines
- [ ] Add your real SKUs, availability and datasheet values (no prices or warranties are stated on the site)

## 4. Brands
- [ ] Review the pre-filled Indian brand list in `BRAND_SLOTS` (`data/services.ts`) — keep only the brands you genuinely stock, and add any others you sell
- [ ] Only add "authorised partner" wording if you have written authorisation

## 5. Savings estimator assumptions (all in `data/config.ts`)
- [ ] `tariffPerUnit` — your local ₹/kWh tariff (currently placeholder ₹8)
- [ ] `sunHoursPerDay` — estimated effective sun hours (currently 4.5)
- [ ] `performanceRatio` — system performance ratio (currently 0.8)
- [ ] `billOffsetFraction` — assumed share of bill offset (currently 0.85)
- [ ] `indicativeCostPerKw` — indicative ₹/kW cost (currently ₹55,000)
- [ ] `indicativeSchemeBenefitUpTo3Kw` / `indicativeSchemeBenefitAbove3Kw` — scheme benefit placeholders
- [ ] `minIndicativeNetCost` — floor shown in the estimate

The site labels the result as an **estimate** and displays the assumptions. Replace these with figures you can stand behind, or remove the cost/benefit rows entirely and keep only system size + savings range.

## 6. Optional enhancements (not included, by design)
- Real product photos (currently category icons)
- Business logo file / favicon
- Google Business Profile link in LocalBusiness structured data
