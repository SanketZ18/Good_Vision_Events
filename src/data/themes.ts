import type { AppIconName } from "@/components/common/IconByName";
import type { ServiceImageKey } from "@/data/services";

export type ThemeCategory =
  | "all"
  | "traditionalWeddings"
  | "modernPreWedding"
  | "familyMilestones"
  | "corporate";

export type ThemeId =
  | "maharashtrian"
  | "rajasthani"
  | "southIndian"
  | "modernFloral"
  | "haldi"
  | "mehendi"
  | "sangeet"
  | "engagement"
  | "dohaleJevan"
  | "namingCeremony"
  | "luxuryBirthday"
  | "corporateGala";

export interface ThemeGalleryItem {
  id: ThemeId;
  category: Exclude<ThemeCategory, "all">;
  serviceCategory: ServiceImageKey;
  paletteSwatches: readonly string[];
  highlightKeys: readonly ["h1", "h2", "h3"];
}

export interface ThemeCraftPillar {
  id: "palettes" | "florals" | "lighting" | "budgetFlex";
  iconName: AppIconName;
}

export const THEME_CATEGORIES: readonly ThemeCategory[] = [
  "all",
  "traditionalWeddings",
  "modernPreWedding",
  "familyMilestones",
  "corporate",
];

export const THEME_GALLERY_ITEMS: readonly ThemeGalleryItem[] = [
  {
    id: "maharashtrian",
    category: "traditionalWeddings",
    serviceCategory: "weddings",
    paletteSwatches: ["#681C2B", "#FFF8EF", "#AD4D2F"],
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "rajasthani",
    category: "traditionalWeddings",
    serviceCategory: "weddings",
    paletteSwatches: ["#681C2B", "#F5D2B3", "#AD4D2F"],
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "southIndian",
    category: "traditionalWeddings",
    serviceCategory: "weddings",
    paletteSwatches: ["#173D35", "#FFF8EF", "#AD4D2F"],
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "modernFloral",
    category: "modernPreWedding",
    serviceCategory: "weddings",
    paletteSwatches: ["#FFF8EF", "#F5D2B3", "#681C2B"],
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "haldi",
    category: "modernPreWedding",
    serviceCategory: "prewedding",
    paletteSwatches: ["#F5D2B3", "#AD4D2F", "#FFF8EF"],
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "mehendi",
    category: "modernPreWedding",
    serviceCategory: "prewedding",
    paletteSwatches: ["#173D35", "#F5D2B3", "#AD4D2F"],
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "sangeet",
    category: "modernPreWedding",
    serviceCategory: "prewedding",
    paletteSwatches: ["#681C2B", "#173D35", "#F5D2B3"],
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "engagement",
    category: "modernPreWedding",
    serviceCategory: "prewedding",
    paletteSwatches: ["#FFF8EF", "#681C2B", "#F5D2B3"],
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "dohaleJevan",
    category: "familyMilestones",
    serviceCategory: "traditional",
    paletteSwatches: ["#F5D2B3", "#173D35", "#FFF8EF"],
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "namingCeremony",
    category: "familyMilestones",
    serviceCategory: "traditional",
    paletteSwatches: ["#FFF8EF", "#AD4D2F", "#F5D2B3"],
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "luxuryBirthday",
    category: "familyMilestones",
    serviceCategory: "birthdays",
    paletteSwatches: ["#681C2B", "#F5D2B3", "#FFFFFF"],
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "corporateGala",
    category: "corporate",
    serviceCategory: "corporate",
    paletteSwatches: ["#173D35", "#FFF8EF", "#352A29"],
    highlightKeys: ["h1", "h2", "h3"],
  },
];

export const THEME_CRAFT_PILLARS: readonly ThemeCraftPillar[] = [
  { id: "palettes", iconName: "palette" },
  { id: "florals", iconName: "flower" },
  { id: "lighting", iconName: "sparkles" },
  { id: "budgetFlex", iconName: "layers" },
];

export function countThemesByCategory(
  category: ThemeCategory,
  items: readonly ThemeGalleryItem[] = THEME_GALLERY_ITEMS,
): number {
  if (category === "all") return items.length;
  return items.filter((item) => item.category === category).length;
}
