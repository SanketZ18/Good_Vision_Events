import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ROUTES } from "@/lib/routes";
import { BRAND_CONFIG, DEFAULT_COMPANY_NAME } from "@/lib/brand";

const SEO_ROUTE_KEYS = {
  [ROUTES.home]: "home",
  [ROUTES.about]: "about",
  [ROUTES.services]: "services",
  [ROUTES.themes]: "themes",
  [ROUTES.packages]: "packages",
  [ROUTES.portfolio]: "portfolio",
  [ROUTES.testimonials]: "testimonials",
  [ROUTES.blog]: "blog",
  [ROUTES.contact]: "contact",
} as const;

function setMetaContent(selector: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    const match = selector.match(/\[(name|property)="([^"]+)"\]/);
    if (!match) return;
    element.setAttribute(match[1], match[2]);
    element.dataset.siteSeo = "true";
    document.head.appendChild(element);
  }
  element.content = content;
}

export function SeoManager() {
  const { pathname } = useLocation();
  const { t } = useTranslation();

  useEffect(() => {
    const routeKey = SEO_ROUTE_KEYS[pathname as keyof typeof SEO_ROUTE_KEYS] || "notFound";
    const locale = "en";
    const title = t(`seo.${routeKey}.title`).replace(
      DEFAULT_COMPANY_NAME,
      BRAND_CONFIG.companyName,
    );
    const description = t(`seo.${routeKey}.description`).replace(
      DEFAULT_COMPANY_NAME,
      BRAND_CONFIG.companyName,
    );

    document.title = title;
    document.documentElement.lang = locale;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:site_name"]', BRAND_CONFIG.companyName);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[property="og:type"]', "website");
    setMetaContent('meta[property="og:url"]', window.location.href);
    setMetaContent('meta[property="og:image"]', `${window.location.origin}/GVlogo.png`);
    setMetaContent('meta[property="og:locale"]', locale === "en" ? "en_IN" : `${locale}_IN`);
    setMetaContent('meta[name="twitter:card"]', "summary");
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', description);
    setMetaContent('meta[name="twitter:image"]', `${window.location.origin}/GVlogo.png`);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      canonical.dataset.siteSeo = "true";
      document.head.appendChild(canonical);
    }
    canonical.href = `${window.location.origin}${pathname}`;
  }, [pathname, t]);

  return null;
}
