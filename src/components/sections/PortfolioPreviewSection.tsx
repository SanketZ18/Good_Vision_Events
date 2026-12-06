import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";
import { ROUTES } from "@/lib/routes";
import { PORTFOLIO_PREVIEW_ITEMS, type PortfolioPreviewItem } from "@/data/homepage";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ActionLink } from "@/components/common/Button";
import { PortfolioCard } from "@/components/cards/PortfolioCard";

export interface PortfolioPreviewSectionProps {
  images: Record<PortfolioPreviewItem["imageKey"], string>;
}

export function PortfolioPreviewSection({ images }: PortfolioPreviewSectionProps) {
  const { t } = useTranslation();

  return (
    <section
      aria-labelledby="portfolio-preview-heading"
      data-scroll-reveal
      className="bg-warm-ivory py-14 md:py-20"
    >
      <div className="editorial-container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            id="portfolio-preview-heading"
            kicker={t("home.portfolio.kicker")}
            title={t("home.portfolio.title")}
            subtitle={t("home.portfolio.subtitle")}
            tone="green"
          />

          <div className="shrink-0">
            <ActionLink
              to={ROUTES.portfolio}
              variant="secondary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              {t("home.portfolio.viewAllCta")}
            </ActionLink>
          </div>
        </div>

        <div data-scroll-stagger className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {PORTFOLIO_PREVIEW_ITEMS.map((item) => (
            <div data-stagger-item key={item.id}>
            <PortfolioCard
              title={t(`home.portfolio.items.${item.id}.title`)}
              category={t(`home.portfolio.items.${item.id}.category`)}
              location={t(`home.portfolio.items.${item.id}.location`)}
              guestScale={t(`home.portfolio.items.${item.id}.guestScale`)}
              summary={t(`home.portfolio.items.${item.id}.summary`)}
              imageSrc={images[item.imageKey]}
              imageAlt={t(`home.portfolio.items.${item.id}.imageAlt`)}
              sampleTag={t("common.sampleTag")}
            />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
