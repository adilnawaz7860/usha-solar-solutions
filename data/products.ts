import type { Product, ProductCategory } from "@/data/types";

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  "Panels",
  "Inverters",
  "Batteries",
  "Structures",
  "Accessories",
  "Lights",
];

/**
 * Typed product catalog.
 * All specifications, capacities and model names below are PLACEHOLDERS.
 * Replace them with your real SKUs, datasheet values and availability.
 * No prices, brands, warranties or stock guarantees are stated here.
 */
export const PRODUCTS: Product[] = [
  {
    id: "panels-mono",
    name: "Monocrystalline Solar Panels [PLACEHOLDER: add capacity range]",
    category: "Panels",
    description: "High-efficiency monocrystalline PV panels for residential, commercial, and farm rooftops. [PLACEHOLDER: confirm exact models you supply]",
    specifications: [
      "Wattage range: [PLACEHOLDER: e.g. ___ W to ___ W]",
      "Cell type: [PLACEHOLDER: Mono PERC / TOPCon / Bifacial]",
      "Datasheet & warranty: [PLACEHOLDER: add exact manufacturer terms]",
    ],
    badge: "Category",
    icon: "Sun",
  },
  {
    id: "panels-poly",
    name: "Polycrystalline Solar Panels [PLACEHOLDER: add capacity range]",
    category: "Panels",
    description: "Polycrystalline PV panels for value-focused rooftop installations. [PLACEHOLDER: confirm availability]",
    specifications: [
      "Wattage range: [PLACEHOLDER: ___ W to ___ W]",
      "Cell type: [PLACEHOLDER: Polycrystalline]",
      "Datasheet & warranty: [PLACEHOLDER: add exact manufacturer terms]",
    ],
    badge: "Category",
    icon: "PanelTop",
  },
  {
    id: "inverters-ongrid",
    name: "On-Grid Solar Inverters [PLACEHOLDER: add kW range]",
    category: "Inverters",
    description: "Grid-tied inverters for net-metered rooftop systems. [PLACEHOLDER: confirm phases, MPPT count, and models]",
    specifications: [
      "Capacity: [PLACEHOLDER: ___ kW to ___ kW]",
      "Phase: [PLACEHOLDER: Single / Three phase]",
      "Monitoring & warranty: [PLACEHOLDER: add exact terms]",
    ],
    badge: "Category",
    icon: "PlugZap",
  },
  {
    id: "inverters-hybrid",
    name: "Hybrid Solar Inverters [PLACEHOLDER: add kW range]",
    category: "Inverters",
    description: "Hybrid inverters combining solar conversion with battery backup support. [PLACEHOLDER: confirm battery compatibility]",
    specifications: [
      "Capacity: [PLACEHOLDER: ___ kW to ___ kW]",
      "Battery support: [PLACEHOLDER: Tubular / Lithium]",
      "Warranty: [PLACEHOLDER: add exact manufacturer terms]",
    ],
    badge: "Category",
    icon: "Zap",
  },
  {
    id: "batteries-tubular",
    name: "Tubular Solar Batteries [PLACEHOLDER: add Ah range]",
    category: "Batteries",
    description: "Deep-cycle tubular batteries for backup power. [PLACEHOLDER: confirm capacities and brands you stock]",
    specifications: [
      "Capacity: [PLACEHOLDER: ___ Ah to ___ Ah]",
      "Voltage: [PLACEHOLDER: 12V / 24V / 48V]",
      "Warranty: [PLACEHOLDER: add exact manufacturer terms]",
    ],
    badge: "Category",
    icon: "BatteryFull",
  },
  {
    id: "batteries-lithium",
    name: "Lithium Solar Batteries [PLACEHOLDER: add kWh range]",
    category: "Batteries",
    description: "Lithium-based storage packs for hybrid and off-grid systems. [PLACEHOLDER: confirm chemistry and BMS specs]",
    specifications: [
      "Capacity: [PLACEHOLDER: ___ kWh to ___ kWh]",
      "Chemistry: [PLACEHOLDER: LiFePO4 / other]",
      "Warranty: [PLACEHOLDER: add exact manufacturer terms]",
    ],
    badge: "Category",
    icon: "BatteryCharging",
  },
  {
    id: "structures",
    name: "Rooftop Mounting Structures [PLACEHOLDER: add material]",
    category: "Structures",
    description: "Rooftop frames and rails for panel installation. [PLACEHOLDER: confirm GI / aluminium options and wind rating]",
    specifications: [
      "Material: [PLACEHOLDER: Hot-dip GI / Aluminium]",
      "Tilt: [PLACEHOLDER: Fixed / Adjustable]",
      "Corrosion & wind rating: [PLACEHOLDER: add datasheet values]",
    ],
    badge: "Category",
    icon: "Blocks",
  },
  {
    id: "accessories",
    name: "Solar Cables & Balance of System (BOS) Accessories",
    category: "Accessories",
    description: "DC cables, MC4 connectors, junction boxes, DCDB/ACDB enclosures, earthing kits, and net-metering accessories. [PLACEHOLDER: add exact SKUs]",
    specifications: [
      "Cable sizes: [PLACEHOLDER: ___ sqmm]",
      "Ratings: [PLACEHOLDER: add voltage / certification]",
      "Pack sizes: [PLACEHOLDER: add drum / coil lengths]",
    ],
    badge: "Category",
    icon: "Cable",
  },
  {
    id: "lights",
    name: "Solar Lights [PLACEHOLDER: add types]",
    category: "Lights",
    description: "Solar street lights, garden lights, and home lighting units. [PLACEHOLDER: confirm which lighting products you supply]",
    specifications: [
      "Wattage range: [PLACEHOLDER: ___ W to ___ W]",
      "Battery & backup: [PLACEHOLDER: add specs]",
      "Warranty: [PLACEHOLDER: add exact manufacturer terms]",
    ],
    badge: "Category",
    icon: "Lightbulb",
  },
];
