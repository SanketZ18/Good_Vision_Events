export interface ServicePreviewItem {
  id:
    | "weddings"
    | "traditional"
    | "prewedding"
    | "birthdays"
    | "corporate"
    | "festivals";
  iconName: "heart" | "sparkles" | "flower" | "cake" | "briefcase" | "flame";
}

export interface AdvantageItem {
  id: "cultural" | "transparent" | "endToEnd" | "hospitality";
  iconName: "compass" | "shieldCheck" | "layers" | "users";
}

export interface FeaturedThemeItem {
  id: "courtyard" | "haldi" | "sangeet";
  imageKey: "themeCourtyard" | "themeHaldi" | "themeSangeet";
}

export interface PortfolioPreviewItem {
  id: "floral" | "banquet" | "festival";
  imageKey: "portfolioFloral" | "portfolioBanquet" | "portfolioFestival";
}

export const HERO_HIGHLIGHT_KEYS = [
  "maharashtra",
  "customPackages",
  "endToEnd",
] as const;

export const SERVICE_PREVIEW_ITEMS: readonly ServicePreviewItem[] = [
  { id: "weddings", iconName: "heart" },
  { id: "traditional", iconName: "sparkles" },
  { id: "prewedding", iconName: "flower" },
  { id: "birthdays", iconName: "cake" },
  { id: "corporate", iconName: "briefcase" },
  { id: "festivals", iconName: "flame" },
];

export const ADVANTAGE_ITEMS: readonly AdvantageItem[] = [
  { id: "cultural", iconName: "compass" },
  { id: "transparent", iconName: "shieldCheck" },
  { id: "endToEnd", iconName: "layers" },
  { id: "hospitality", iconName: "users" },
];

export const FEATURED_THEME_ITEMS: readonly FeaturedThemeItem[] = [
  { id: "courtyard", imageKey: "themeCourtyard" },
  { id: "haldi", imageKey: "themeHaldi" },
  { id: "sangeet", imageKey: "themeSangeet" },
];

export const PORTFOLIO_PREVIEW_ITEMS: readonly PortfolioPreviewItem[] = [
  { id: "floral", imageKey: "portfolioFloral" },
  { id: "banquet", imageKey: "portfolioBanquet" },
  { id: "festival", imageKey: "portfolioFestival" },
];

