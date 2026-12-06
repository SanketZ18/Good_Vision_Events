import type { AppIconName } from "@/components/common/IconByName";
import type { ServiceImageKey } from "@/data/services";
import type { ThemeId } from "@/data/themes";

export type PortfolioCategory =
  | "all"
  | "weddings"
  | "preWedding"
  | "receptions"
  | "corporateCultural";

export type PortfolioProjectId =
  | "stoneReception"
  | "lotusMandap"
  | "palaceMandap"
  | "marigoldHaldi"
  | "emeraldSangeet"
  | "chandelierBanquet"
  | "corporateAwards"
  | "deepotsavCultural";

export interface PortfolioProjectItem {
  id: PortfolioProjectId;
  category: Exclude<PortfolioCategory, "all">;
  serviceCategory: ServiceImageKey;
  relatedTheme?: ThemeId;
  featuredOnAll?: boolean;
  highlightKeys: readonly ["h1", "h2", "h3"];
}

export interface TransformationStageSpec {
  id: "spatial" | "fabrication" | "ambience";
  stepNumber: string;
  iconName: AppIconName;
}

export const PORTFOLIO_CATEGORIES: readonly PortfolioCategory[] = [
  "all",
  "weddings",
  "preWedding",
  "receptions",
  "corporateCultural",
];

export const PORTFOLIO_PROJECTS: readonly PortfolioProjectItem[] = [
  {
    id: "stoneReception",
    category: "receptions",
    serviceCategory: "weddings",
    relatedTheme: "engagement",
    featuredOnAll: true,
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "lotusMandap",
    category: "weddings",
    serviceCategory: "weddings",
    relatedTheme: "maharashtrian",
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "palaceMandap",
    category: "weddings",
    serviceCategory: "destination",
    relatedTheme: "rajasthani",
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "marigoldHaldi",
    category: "preWedding",
    serviceCategory: "prewedding",
    relatedTheme: "haldi",
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "emeraldSangeet",
    category: "preWedding",
    serviceCategory: "prewedding",
    relatedTheme: "sangeet",
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "chandelierBanquet",
    category: "receptions",
    serviceCategory: "birthdays",
    relatedTheme: "luxuryBirthday",
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "corporateAwards",
    category: "corporateCultural",
    serviceCategory: "corporate",
    relatedTheme: "corporateGala",
    highlightKeys: ["h1", "h2", "h3"],
  },
  {
    id: "deepotsavCultural",
    category: "corporateCultural",
    serviceCategory: "festivals",
    highlightKeys: ["h1", "h2", "h3"],
  },
];

export const TRANSFORMATION_STEPS: readonly TransformationStageSpec[] = [
  { id: "spatial", stepNumber: "01", iconName: "compass" },
  { id: "fabrication", stepNumber: "02", iconName: "layers" },
  { id: "ambience", stepNumber: "03", iconName: "sparkles" },
];

export function countPortfolioByCategory(
  category: PortfolioCategory,
  items: readonly PortfolioProjectItem[] = PORTFOLIO_PROJECTS,
): number {
  if (category === "all") return items.length;
  return items.filter((item) => item.category === category).length;
}
