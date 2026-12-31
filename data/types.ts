import type { IconName } from "@/data/icons";

export type ProductCategory =
  | "Panels"
  | "Inverters"
  | "Batteries"
  | "Structures"
  | "Accessories"
  | "Lights";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  /** Editable placeholder specs — replace with your actual product datasheets */
  specifications: string[];
  badge?: string;
  icon: IconName;
}

export interface ServiceItem {
  id: string;
  titleEn: string;
  descEn: string;
  badgeEn: string;
  icon: IconName;
}

export interface BrandSlot {
  name: string;
  badge: string;
}
