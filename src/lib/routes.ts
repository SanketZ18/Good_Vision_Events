export const ROUTES = {
  home: "/",
  about: "/about",
  services: "/services",
  themes: "/themes",
  packages: "/packages",
  portfolio: "/portfolio",
  testimonials: "/testimonials",
  blog: "/blog",
  contact: "/contact",
} as const;

export type AppRoutePath = (typeof ROUTES)[keyof typeof ROUTES];

export type NavKey =
  | "home"
  | "about"
  | "services"
  | "themes"
  | "packages"
  | "portfolio"
  | "testimonials"
  | "blog"
  | "contact";

export interface NavItem {
  key: NavKey;
  path: AppRoutePath;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { key: "home", path: ROUTES.home },
  { key: "about", path: ROUTES.about },
  { key: "services", path: ROUTES.services },
  { key: "themes", path: ROUTES.themes },
  { key: "packages", path: ROUTES.packages },
  { key: "portfolio", path: ROUTES.portfolio },
  { key: "testimonials", path: ROUTES.testimonials },
  { key: "blog", path: ROUTES.blog },
  { key: "contact", path: ROUTES.contact },
];
