import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { FEATURED_THEME_ITEMS, type FeaturedThemeItem } from "@/data/homepage";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ActionLink } from "@/components/common/Button";
import { ThemeCard } from "@/components/cards/ThemeCard";

export interface FeaturedThemesSectionProps {
  images: Record<FeaturedThemeItem["imageKey"], string>;
}

export function FeaturedThemesSection({ images }: FeaturedThemesSectionProps) {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="featured-themes-heading"
      data-scroll-reveal
      className="bg-pure-white py-14 md:py-20"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="featured-themes-heading"
            kicker={t("home.themes.kicker")}
            title={t("home.themes.title")}
            subtitle={t("home.themes.subtitle")}
            tone="maroon"
          />

          <div className="shrink-0">
            <ActionLink
              to={ROUTES.themes}
              variant="outline"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              {t("home.themes.viewAllCta")}
            </ActionLink>
          </div>
        </div>

        <div data-scroll-stagger className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURED_THEME_ITEMS.map((item) => (
            <div data-stagger-item key={item.id}>
            <ThemeCard
              title={t(`home.themes.items.${item.id}.title`)}
              category={t(`home.themes.items.${item.id}.category`)}
              description={t(`home.themes.items.${item.id}.description`)}
              imageSrc={images[item.imageKey]}
              imageAlt={t(`home.themes.items.${item.id}.imageAlt`)}
              ctaLabel={t("home.themes.cardCta")}
            />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
