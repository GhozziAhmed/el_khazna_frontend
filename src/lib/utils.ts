import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import * as LucideIcons from "lucide-react";

// Define a type for a valid icon component name
type LucideIconName = keyof typeof LucideIcons;

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getIconComponent = (iconName: string) => {
  // Use the type assertion to tell TypeScript we expect iconName to be a valid key
  const Icon = LucideIcons[iconName as LucideIconName];
  if (Icon) {
    return Icon;
  }
  // Fallback icon if the name doesn't match a Lucide icon
  return LucideIcons.Ban;
};

/**
 * List of all available icon names for use in a selector/dropdown UI.
 */
export const availableIcons: string[] = Object.keys(LucideIcons).filter(
  (name) => {
    return ![
      "Icon",
      "Provider",
      "Context",
      "Props",
      "Lucide",
      "createLucideIcon",
      "icons",
    ].some((key) => name.includes(key));
  }
);

