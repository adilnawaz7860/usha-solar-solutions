import {
  BatteryCharging,
  BatteryFull,
  Blocks,
  Cable,
  ClipboardList,
  Droplets,
  FileText,
  House,
  Lightbulb,
  PanelTop,
  PlugZap,
  Sun,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";

export type IconName =
  | "Sun"
  | "PanelTop"
  | "PlugZap"
  | "Zap"
  | "BatteryCharging"
  | "BatteryFull"
  | "Blocks"
  | "Cable"
  | "Lightbulb"
  | "House"
  | "Wrench"
  | "Droplets"
  | "ClipboardList"
  | "FileText";

/** Central Lucide icon map used by services and product data. */
export const ICONS: Record<IconName, LucideIcon> = {
  Sun,
  PanelTop,
  PlugZap,
  Zap,
  BatteryCharging,
  BatteryFull,
  Blocks,
  Cable,
  Lightbulb,
  House,
  Wrench,
  Droplets,
  ClipboardList,
  FileText,
};
