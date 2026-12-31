import type { ServiceItem, BrandSlot } from "@/data/types";

/**
 * Services translated into simple English.
 * NOTE: The source Hindi image was not readable by this model, so this list is
 * editable placeholder copy based on the business category. Review and correct
 * it against your actual image before publishing.
 */
export const SERVICES: ServiceItem[] = [
  {
    id: "s1",
    titleEn: "Solar System Installation",
    descEn: "Installation support for on-grid, off-grid, and hybrid rooftop systems for homes, shops, and farms. [PLACEHOLDER: confirm exact system types you offer]",
    badgeEn: "Installation",
    icon: "House",
  },
  {
    id: "s2",
    titleEn: "Solar Panels & BOS Equipment Supply",
    descEn: "Supply of solar panels, inverters, batteries, mounting structures, cables, and accessories for end customers and local retailers.",
    badgeEn: "Supply",
    icon: "PanelTop",
  },
  {
    id: "s3",
    titleEn: "Service & Maintenance",
    descEn: "System check-ups and maintenance support. [PLACEHOLDER: add your actual service scope]",
    badgeEn: "Support",
    icon: "Wrench",
  },
  {
    id: "s4",
    titleEn: "Panel Cleaning",
    descEn: "Cleaning support to help keep panels free of dust and debris. [PLACEHOLDER: confirm if you offer this]",
    badgeEn: "Cleaning",
    icon: "Droplets",
  },
  {
    id: "s5",
    titleEn: "System Sizing & Consultation",
    descEn: "Help choosing a system size based on your electricity usage and roof space.",
    badgeEn: "Advisory",
    icon: "ClipboardList",
  },
  {
    id: "s6",
    titleEn: "Government Scheme Guidance",
    descEn: "General guidance on available central and state solar schemes. Eligibility and benefits depend on current official rules. [PLACEHOLDER: confirm your exact assistance scope]",
    badgeEn: "Guidance",
    icon: "FileText",
  },
];

/**
 * Well-known Indian solar brands commonly stocked by equipment vendors.
 * REVIEW BEFORE PUBLISHING: confirm which of these you actually sell and
 * remove any you do not stock. No "authorised partner" claim is made here.
 */
export const BRAND_SLOTS: BrandSlot[] = [
  { name: "Tata Power Solar", badge: "Panels" },
  { name: "Waaree", badge: "Panels" },
  { name: "Vikram Solar", badge: "Panels" },
  { name: "Adani Solar", badge: "Panels" },
  { name: "Loom Solar", badge: "Panels & Inverters" },
  { name: "Microtek", badge: "Inverters" },
  { name: "Luminous", badge: "Inverters & Batteries" },
  { name: "UTL Solar", badge: "Inverters & Batteries" },
  { name: "Exide", badge: "Batteries" },
  { name: "Livguard", badge: "Batteries" },
];
