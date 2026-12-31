import React from "react";
import { ICONS, type IconName } from "@/data/icons";

export function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  const LucideIcon = ICONS[name];
  return <LucideIcon className={className} aria-hidden="true" />;
}
