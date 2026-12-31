/**
 * Single source of truth for site constants and estimator assumptions.
 *
 * IMPORTANT: All commercial values below are clearly marked PLACEHOLDERS.
 * Replace them with your actual business terms before publishing.
 * Nothing here is a quoted price, guarantee, or government scheme promise.
 */
export const CONTACT_INFO = {
  phone: "+91 9807821688",
  phoneClean: "919807821688",
  instagramUrl: "https://www.instagram.com/usha_solar_solutions",
  instagramHandle: "@usha_solar_solutions",
  vendorName: "Usha Solar Solutions",
  /** PLACEHOLDER — replace with your actual service area / address */
  locationPlaceholder: "[PLACEHOLDER: Add your city / shop address and service area]",
  /** PLACEHOLDER — replace with your live website domain if you have one */
  siteUrlPlaceholder: "https://example.com",
} as const;

export const ESTIMATOR_CONFIG = {
  /** PLACEHOLDER ASSUMPTION: average tariff in ₹ per kWh (kWh = 1 unit) */
  tariffPerUnit: 8,
  /** PLACEHOLDER ASSUMPTION: effective peak-sun hours per day */
  sunHoursPerDay: 4.5,
  /** PLACEHOLDER ASSUMPTION: system performance ratio (0.8 = 80%) */
  performanceRatio: 0.8,
  /** PLACEHOLDER ASSUMPTION: fraction of bill offset by a right-sized system */
  billOffsetFraction: 0.85,
  /** PLACEHOLDER ASSUMPTION: indicative gross cost in ₹ per kW, before any scheme benefit */
  indicativeCostPerKw: 55000,
  /** PLACEHOLDER ASSUMPTION: indicative scheme benefit in ₹ for systems up to 3 kW */
  indicativeSchemeBenefitUpTo3Kw: 78000,
  /** PLACEHOLDER ASSUMPTION: indicative scheme benefit for systems above 3 kW */
  indicativeSchemeBenefitAbove3Kw: 60000,
  /** PLACEHOLDER: minimum indicative net investment shown (₹) */
  minIndicativeNetCost: 15000,
  /** Number of days in the month used for the calculation */
  daysPerMonth: 30,
} as const;

export const WHATSAPP_BASE = `https://wa.me/${CONTACT_INFO.phoneClean}`;

export function whatsappLink(message: string): string {
  return `${WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}
