import { useTranslation } from "react-i18next";
import { ArrowRight, ArrowLeft } from "lucide-react";
import { ROUTES, type NavKey } from "@/lib/routes";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ActionLink } from "@/components/common/Button";
import { HOMEPAGE_MEDIA } from "@/lib/homepageMedia";

export interface StagePlaceholderPageProps {
  pageKey: NavKey | "notFound";
}

export function StagePlaceholderPage({ pageKey }: StagePlaceholderPageProps) {
  const { t } = useTranslation();
  const isContact = pageKey === "contact";
  const isHome = pageKey === "home";

  return (
    <section
      className="editorial-container bg-cover bg-center py-14 md:py-24"
      style={{
        backgroundImage: `linear-gradient(90deg, rgba(43, 7, 22, 0.86), rgba(43, 7, 22, 0.55)), url(${HOMEPAGE_MEDIA.heroMandap})`,
      }}
    >
      <div className="rounded-2xl border border-deep-charcoal/10 bg-pure-white p-7 shadow-[var(--shadow-soft)] md:p-12">
        <SectionHeading
          as="h1"
          kicker={t(`pages.${pageKey}.kicker`)}
          title={t(`pages.${pageKey}.title`)}
          subtitle={t(`pages.${pageKey}.subtitle`)}
          tone="maroon"
        />

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {!isContact ? (
            <ActionLink
              to={ROUTES.contact}
              variant="primary"
              size="md"
              rightIcon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              {t("common.planYourEvent")}
            </ActionLink>
          ) : null}

          {!isHome ? (
            <ActionLink
              to={ROUTES.home}
              variant={isContact ? "primary" : "outline"}
              size="md"
              leftIcon={<ArrowLeft className="h-4 w-4" aria-hidden="true" />}
            >
              {t("common.backToHome")}
            </ActionLink>
          ) : (
            <ActionLink to={ROUTES.services} variant="secondary" size="md">
              {t("common.exploreServices")}
            </ActionLink>
          )}
        </div>
      </div>
    </section>
  );
}
